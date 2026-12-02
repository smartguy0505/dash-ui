// A small MQTT 3.1.1 broker over a WebSocket, for the checks of Dash.mqtt (test/behaviour.mjs), on the suite's own server.
// It is strict where a client can go wrong: the WebSocket's subprotocol and binary frames, each packet's fixed flags, the
// reserved bits, string lengths in bytes, the protocol name and level, and that a packet is read to its last byte.
// What it finds wrong goes in broker.errors, and that connection is closed, as a broker does.
// And what the checks need: what it got (broker.got, raw), raw bytes sent and cut across frames, refusals, quiet pings.
import { createHash } from 'node:crypto';

// written from the spec's own words (4.7), and on purpose not like Dash.mqtt.match: two ways of reading it
const matches = (filter, topic) => {
  if (topic.startsWith('$') && /^[+#]/.test(filter)) return false;
  const re = filter.split('/').map((level, i) => (level === '#' ? (i ? '(?:/.*)?' : '.*') : (i ? '/' : '') + (level === '+' ? '[^/]*' : level.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))).join('');
  return new RegExp(`^${re}$`, 's').test(topic);
};

const size = (n) => { const out = []; do { let d = n % 128; n = Math.floor(n / 128); if (n) d |= 128; out.push(d); } while (n); return Buffer.from(out); };
const str = (s) => { const b = Buffer.from(s, 'utf8'); return Buffer.concat([Buffer.from([b.length >> 8, b.length & 255]), b]); };
export const mqttPacket = (first, ...parts) => { const body = Buffer.concat(parts.map((p) => Buffer.from(p))); return Buffer.concat([Buffer.from([first]), size(body.length), body]); };
export const mqttPublish = (topic, payload, { qos = 0, pid = 1, retain = false } = {}) =>
  mqttPacket(0x30 | (qos << 1) | (retain ? 1 : 0), str(topic), qos ? Buffer.from([pid >> 8, pid & 255]) : Buffer.alloc(0), Buffer.from(payload));

export const mqttBroker = (server, { path = '/mqtt', users = { ada: 'secret' } } = {}) => {
  const clients = new Set(), retained = new Map();
  const broker = { got: [], errors: [], clients, refuse: new Set(), quietPings: false, holdConnack: false, held: [], connects: 0 };
  const frame = (op, payload) => {
    const n = payload.length;
    const head = n < 126 ? Buffer.from([0x80 | op, n]) : n < 65536 ? Buffer.from([0x80 | op, 126, n >> 8, n & 255]) : Buffer.concat([Buffer.from([0x80 | op, 127]), (() => { const b = Buffer.alloc(8); b.writeBigUInt64BE(BigInt(n)); return b; })()]);
    return Buffer.concat([head, payload]);
  };
  const wrong = (c, why) => { broker.errors.push(`${c.id ?? '?'}: ${why}`); c.close(); };

  server.on('upgrade', (req, socket) => {
    if (new URL(req.url, 'http://x').pathname !== path) { socket.destroy(); return; }
    const asked = String(req.headers['sec-websocket-protocol'] || '').split(',').map((p) => p.trim());
    if (!asked.includes('mqtt')) { broker.errors.push(`no "mqtt" subprotocol: ${asked}`); socket.end('HTTP/1.1 400 Bad Request\r\n\r\n'); return; }
    const accept = createHash('sha1').update(req.headers['sec-websocket-key'] + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64');
    socket.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${accept}\r\nSec-WebSocket-Protocol: mqtt\r\n\r\n`);
    const c = { socket, id: null, subs: new Set(), raw: Buffer.alloc(0), mq: Buffer.alloc(0), open: true };
    c.sendRaw = (bytes, cuts = []) => { // cut: where one frame ends and the next begins
      const b = Buffer.from(bytes);
      [0, ...cuts, b.length].forEach((at, i, all) => { if (i < all.length - 1 && all[i + 1] > at) socket.write(frame(2, b.subarray(at, all[i + 1]))); });
    };
    c.close = () => { if (!c.open) return; c.open = false; try { socket.write(frame(8, Buffer.from([3, 232]))); } catch { /* gone */ } socket.end(); clients.delete(c); };
    clients.add(c);
    socket.on('data', (d) => { c.raw = Buffer.concat([c.raw, d]); frames(c); });
    socket.on('close', () => { c.open = false; clients.delete(c); });
    socket.on('error', () => {});
  });

  // WebSocket frames from the client: masked, as a browser's are
  const frames = (c) => {
    for (;;) {
      const b = c.raw;
      if (b.length < 2) return;
      const op = b[0] & 15, masked = b[1] & 128;
      let n = b[1] & 127, at = 2;
      if (n === 126) { if (b.length < 4) return; n = b.readUInt16BE(2); at = 4; } else if (n === 127) { if (b.length < 10) return; n = Number(b.readBigUInt64BE(2)); at = 10; }
      if (!masked) return wrong(c, 'a frame without a mask');
      if (b.length < at + 4 + n) return;
      const mask = b.subarray(at, at + 4), data = Buffer.from(b.subarray(at + 4, at + 4 + n));
      for (let i = 0; i < data.length; i++) data[i] ^= mask[i % 4];
      c.raw = b.subarray(at + 4 + n);
      if (op === 8) { c.close(); return; }
      if (op === 9) { c.socket.write(frame(10, data)); continue; }
      if (op === 1) return wrong(c, 'a text frame: MQTT goes in binary frames');
      if (op === 2 || op === 0) { c.mq = Buffer.concat([c.mq, data]); packets(c); }
    }
  };

  const packets = (c) => {
    while (c.open && c.mq.length >= 2) {
      let n = 0, mult = 1, i = 1;
      for (;; i++) {
        if (i > 4) return wrong(c, 'a remaining length of more than 4 bytes');
        if (i >= c.mq.length) return;
        n += (c.mq[i] & 127) * mult;
        mult *= 128;
        if (!(c.mq[i] & 128)) break;
      }
      if (c.mq.length < i + 1 + n) return;
      const head = c.mq[0], body = c.mq.subarray(i + 1, i + 1 + n), whole = c.mq.subarray(0, i + 1 + n);
      c.mq = c.mq.subarray(i + 1 + n);
      broker.got.push({ client: c.id, head, hex: whole.toString('hex') });
      packet(c, head, body);
    }
  };

  const packet = (c, head, body) => {
    let at = 0;
    const need = (k) => { if (at + k > body.length) throw new Error('a packet shorter than it says'); };
    const u16 = () => { need(2); const v = body.readUInt16BE(at); at += 2; return v; };
    const text = () => { const k = u16(); need(k); const s = body.toString('utf8', at, at + k); if (Buffer.byteLength(s) !== k) throw new Error('a string that isn’t UTF-8'); at += k; return s; };
    const end = () => { if (at !== body.length) throw new Error(`${body.length - at} bytes left over`); };
    const type = head >> 4, flags = head & 15;
    try {
      if (!c.id && type !== 1) throw new Error('a packet before CONNECT');
      if (type === 1) { // CONNECT
        if (flags) throw new Error('CONNECT with flags');
        if (c.id) throw new Error('a second CONNECT');
        if (text() !== 'MQTT') throw new Error('the protocol name isn’t MQTT');
        need(2);
        const level = body[at++], cf = body[at++];
        if (level !== 4) throw new Error(`level ${level}, not 4`);
        if (cf & 1) throw new Error('the reserved connect flag is set');
        if ((cf & 64) && !(cf & 128)) throw new Error('a password without a user name');
        const keep = u16(), id = text();
        if (cf & 4) throw new Error('a will (not used here)');
        const user = cf & 128 ? text() : null, pass = cf & 64 ? text() : null;
        end();
        c.id = id || '(none)';
        c.keep = keep;
        c.user = user;
        broker.connects++;
        const code = broker.refuse.has('connect') ? 5 : user != null && users[user] !== pass ? 4 : 0;
        if (broker.holdConnack) { broker.held.push(c); return; } // the checks let it go (broker.release())
        c.socket.write(frame(2, Buffer.from([0x20, 2, 0, code])));
        if (code) setTimeout(() => c.close(), 20);
        else for (const o of clients) if (o !== c && o.id === c.id) o.close(); // the same id: the older one goes, as brokers do
      } else if (type === 8) { // SUBSCRIBE
        if (flags !== 2) throw new Error(`SUBSCRIBE with flags ${flags}, not 2`);
        const pid = u16(), codes = [], fresh = [];
        while (at < body.length) {
          const f = text();
          need(1);
          const qos = body[at++];
          if (qos & 0xfc) throw new Error('reserved bits in a requested QoS');
          if (broker.refuse.has(f)) { codes.push(0x80); continue; }
          codes.push(0);
          c.subs.add(f);
          fresh.push(f);
        }
        if (!codes.length) throw new Error('SUBSCRIBE with no topic');
        c.socket.write(frame(2, mqttPacket(0x90, [pid >> 8, pid & 255], codes)));
        for (const [topic, payload] of retained) if (fresh.some((f) => matches(f, topic))) c.socket.write(frame(2, mqttPublish(topic, payload, { retain: true })));
      } else if (type === 10) { // UNSUBSCRIBE
        if (flags !== 2) throw new Error(`UNSUBSCRIBE with flags ${flags}, not 2`);
        const pid = u16();
        while (at < body.length) c.subs.delete(text());
        c.socket.write(frame(2, Buffer.from([0xb0, 2, pid >> 8, pid & 255])));
      } else if (type === 3) { // PUBLISH
        const qos = (flags >> 1) & 3;
        if (qos) throw new Error('QoS above 0 from a QoS 0 client');
        const topic = text();
        if (!topic || /[+#]/.test(topic)) throw new Error(`publishing to "${topic}"`);
        const payload = Buffer.from(body.subarray(at));
        if (flags & 1) { if (payload.length) retained.set(topic, payload); else retained.delete(topic); }
        broker.publish(topic, payload);
      } else if (type === 12) { // PINGREQ
        if (flags || body.length) throw new Error('a PINGREQ with flags or a body');
        if (!broker.quietPings) c.socket.write(frame(2, Buffer.from([0xd0, 0])));
      } else if (type === 14) { // DISCONNECT
        if (flags || body.length) throw new Error('a DISCONNECT with flags or a body');
        c.close();
      } else if (type === 4) { // PUBACK, for a QoS 1 message of the checks
        if (flags) throw new Error('PUBACK with flags');
        u16();
        end();
      } else throw new Error(`packet type ${type} from a client`);
    } catch (err) {
      wrong(c, err.message);
    }
  };

  // to every client that subscribed to it (once, also when two of its filters take it)
  broker.publish = (topic, payload, options) => {
    for (const c of clients) if (c.open && [...c.subs].some((f) => matches(f, topic))) c.socket.write(frame(2, mqttPublish(topic, payload, options)));
  };
  broker.raw = (bytes, cuts) => { for (const c of clients) if (c.open) c.sendRaw(bytes, cuts); };
  broker.kick = () => { for (const c of [...clients]) c.close(); };
  broker.release = () => { broker.holdConnack = false; for (const c of broker.held.splice(0)) if (c.open) c.socket.write(frame(2, Buffer.from([0x20, 2, 0, 0]))); };
  broker.reset = () => { broker.got.length = 0; broker.errors.length = 0; broker.refuse.clear(); broker.quietPings = false; broker.holdConnack = false; broker.held.length = 0; broker.connects = 0; retained.clear(); broker.kick(); };
  broker.matches = matches;
  return broker;
};
