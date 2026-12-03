// A stand-in for an ESP32 that runs examples/esp32/esp32.ino, for the checks of the ESP32 page (test/behaviour.mjs).
// It answers as the sketch does: GET / is examples/esp32/index.html.gz, as it is, with Content-Encoding: gzip; GET /status
// is board.status as JSON. Anything else is a 404, and goes in board.other: the page must ask for nothing else.
// board.down makes /status fail as a board that went away does (the connection drops); board.asked counts the asks.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

export const esp32Board = async (status) => {
  const page = await readFile(new URL('../examples/esp32/index.html.gz', import.meta.url));
  const board = { status, other: [], asked: 0, down: false };
  const server = createServer((req, res) => {
    const path = new URL(req.url, 'http://x').pathname;
    if (req.method === 'GET' && path === '/') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Content-Encoding': 'gzip', 'Content-Length': page.length, 'Cache-Control': 'no-cache', Connection: 'close' }).end(page);
    } else if (req.method === 'GET' && path === '/status') {
      board.asked++;
      if (board.down) { req.socket.destroy(); return; }
      const body = JSON.stringify(board.status);
      res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', Connection: 'close' }).end(body);
    } else {
      if (path !== '/favicon.ico') board.other.push(`${req.method} ${path}`); // (a browser asks for that by itself; the sketch says 404)
      res.writeHead(404, { 'Content-Type': 'text/plain', Connection: 'close' }).end('Not found');
    }
  });
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  board.url = `http://127.0.0.1:${server.address().port}/`;
  board.close = () => new Promise((ok) => { server.closeAllConnections?.(); server.close(ok); });
  return board;
};
