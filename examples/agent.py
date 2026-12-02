#!/usr/bin/env python3
"""A small agent for a Linux box (a Raspberry Pi, a gateway, a server): GET /status answers with what the box is doing,
as JSON, for a dash-ui page. It also serves examples/linux.html and the kit, so the box shows its own page:

    python3 examples/agent.py                       # then open http://127.0.0.1:8090/
    python3 examples/agent.py --host 0.0.0.0 --token "$(cat token)"     # from other machines, with a token
    python3 examples/agent.py --cors https://dash.example.org           # for a page served from somewhere else

Python 3.8 or newer, the standard library only. It reads /proc and /sys and changes nothing: there is no way to run or
set anything through it. With --token, /status needs "Authorization: Bearer <token>" (or ?token=, for a quick look).
Bound to 127.0.0.1 unless --host says otherwise. Put it behind https (a reverse proxy) before it leaves your network.

/status (numbers are plain numbers; a part the box doesn't have is left out):
    name, kind, model, os, firmware (the kernel), lastSeen (Unix seconds), uptime (seconds), cpus,
    cpu (0-1, busy since the last ask), load [1, 5, 15 min], memory {total, available} and disk {total, used} in bytes,
    temps [{label, value} in °C], net [{name, rx, tx} bytes since boot]
"""
import argparse
import glob
import hmac
import json
import os
import platform
import shutil
import socket
import sys
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

KIT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # the folder with dash.css and dash.js
FILES = {  # the only files it serves
    '/': ('examples/linux.html', 'text/html; charset=utf-8'),
    '/linux.html': ('examples/linux.html', 'text/html; charset=utf-8'),
    '/dash.css': ('dash.css', 'text/css; charset=utf-8'),
    '/dash.js': ('dash.js', 'text/javascript; charset=utf-8'),
}


def read(path, default=None):
    try:
        with open(path, encoding='utf-8', errors='replace') as f:
            return f.read().strip()
    except OSError:
        return default


def cpu_times():
    """(busy, total) jiffies from the first line of /proc/stat"""
    parts = (read('/proc/stat', '') or '').split('\n', 1)[0].split()
    if len(parts) < 5 or parts[0] != 'cpu':
        return None
    values = [int(v) for v in parts[1:]]
    idle = values[3] + (values[4] if len(values) > 4 else 0)  # idle + iowait
    return sum(values) - idle, sum(values)


class Box:
    def __init__(self):
        self.lock = threading.Lock()
        self.last = cpu_times()

    def cpu(self):
        with self.lock:
            now, before = cpu_times(), self.last
            self.last = now
        if not now or not before or now[1] == before[1]:
            return None
        return round((now[0] - before[0]) / (now[1] - before[1]), 3)

    def status(self):
        out = {'name': socket.gethostname(), 'kind': 'Linux box', 'lastSeen': round(time.time(), 3)}
        model = read('/proc/device-tree/model') or read('/sys/class/dmi/id/product_name')
        if model:
            out['model'] = model.rstrip('\x00')
        release = {}
        for line in (read('/etc/os-release', '') or '').splitlines():
            key, _, value = line.partition('=')
            release[key] = value.strip().strip('"')
        if release.get('PRETTY_NAME'):
            out['os'] = release['PRETTY_NAME']
        out['firmware'] = platform.release()
        uptime = read('/proc/uptime')
        if uptime:
            out['uptime'] = round(float(uptime.split()[0]))
        out['cpus'] = os.cpu_count()
        busy = self.cpu()
        if busy is not None:
            out['cpu'] = busy
        try:
            out['load'] = [round(v, 2) for v in os.getloadavg()]
        except OSError:
            pass
        mem = {}
        for line in (read('/proc/meminfo', '') or '').splitlines():
            key, _, value = line.partition(':')
            if key in ('MemTotal', 'MemAvailable'):
                mem[key] = int(value.split()[0]) * 1024
        if 'MemTotal' in mem:
            out['memory'] = {'total': mem['MemTotal'], 'available': mem.get('MemAvailable', 0)}
        try:
            disk = shutil.disk_usage('/')
            out['disk'] = {'total': disk.total, 'used': disk.used}
        except OSError:
            pass
        temps = []
        for zone in sorted(glob.glob('/sys/class/thermal/thermal_zone*')):
            value = read(os.path.join(zone, 'temp'))
            if value and value.lstrip('-').isdigit():
                temps.append({'label': read(os.path.join(zone, 'type'), os.path.basename(zone)), 'value': int(value) / 1000})
        if temps:
            out['temps'] = temps
        net = []
        for line in (read('/proc/net/dev', '') or '').splitlines()[2:]:
            name, _, rest = line.partition(':')
            fields = rest.split()
            if name.strip() != 'lo' and len(fields) >= 9:
                net.append({'name': name.strip(), 'rx': int(fields[0]), 'tx': int(fields[8])})
        if net:
            out['net'] = net
        return out


def handler(box, token, cors):
    class Handler(BaseHTTPRequestHandler):
        def version_string(self):  # (not the Python version)
            return 'dash-agent'

        def log_message(self, *args):  # quiet: a page asks every few seconds
            pass

        def send(self, code, body, kind='application/json', extra=None):
            data = body if isinstance(body, bytes) else body.encode('utf-8')
            self.send_response(code)
            self.send_header('Content-Type', kind)
            self.send_header('Content-Length', str(len(data)))
            self.send_header('Cache-Control', 'no-store')
            self.send_header('X-Content-Type-Options', 'nosniff')
            if cors:
                self.send_header('Access-Control-Allow-Origin', cors)
                self.send_header('Vary', 'Origin')
            for key, value in (extra or {}).items():
                self.send_header(key, value)
            self.end_headers()
            if self.command != 'HEAD':
                self.wfile.write(data)

        def allowed(self, query):
            if not token:
                return True
            given = self.headers.get('Authorization', '')
            given = given[7:] if given.startswith('Bearer ') else (query.get('token') or [''])[0]
            return hmac.compare_digest(given.encode(), token.encode())

        def do_OPTIONS(self):  # a page on another origin asks first when it sends a token
            self.send(204, b'', extra={'Access-Control-Allow-Methods': 'GET', 'Access-Control-Allow-Headers': 'Authorization'} if cors else None)

        def do_GET(self):
            url = urlparse(self.path)
            if url.path == '/status':
                if not self.allowed(parse_qs(url.query)):
                    return self.send(401, json.dumps({'error': 'This needs the token'}), extra={'WWW-Authenticate': 'Bearer'})
                return self.send(200, json.dumps(box.status()))
            if url.path in FILES:
                name, kind = FILES[url.path]
                try:
                    with open(os.path.join(KIT, name), 'rb') as f:
                        return self.send(200, f.read(), kind)
                except OSError:
                    pass
            self.send(404, json.dumps({'error': 'Not here'}))

        do_HEAD = do_GET

    return Handler


def main():
    ask = argparse.ArgumentParser(description='What this Linux box is doing, at GET /status, for a dash-ui page.')
    ask.add_argument('--host', default='127.0.0.1', help='where to listen (127.0.0.1; 0.0.0.0 for every network)')
    ask.add_argument('--port', type=int, default=8090, help='the port (8090; 0 takes a free one and prints it)')
    ask.add_argument('--token', default=os.environ.get('DASH_AGENT_TOKEN', ''), help='a token /status asks for (or DASH_AGENT_TOKEN)')
    ask.add_argument('--cors', default='', help='the origin of a page on another server allowed to read /status')
    args = ask.parse_args()
    if args.host not in ('127.0.0.1', 'localhost', '::1') and not args.token:
        print('Listening beyond this machine with no --token: anyone who can reach it can read /status.', file=sys.stderr)
    server = ThreadingHTTPServer((args.host, args.port), handler(Box(), args.token, args.cors))
    print(f'dash agent: http://{args.host}:{server.server_address[1]}/', flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == '__main__':
    main()
