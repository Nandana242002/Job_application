const http = require('http');
const fs = require('fs');
const path = require('path');

const DATA = path.join(__dirname, 'jobs.json');
const PAGE = path.join(__dirname, 'public', 'index.html');

const read = () => (fs.existsSync(DATA) ? JSON.parse(fs.readFileSync(DATA, 'utf8')) : []);

http.createServer((req, res) => {
  const send = (code, body, type = 'application/json') => {
    res.writeHead(code, { 'Content-Type': type });
    res.end(body);
  };

  if (req.url === '/' && req.method === 'GET') return send(200, fs.readFileSync(PAGE), 'text/html; charset=utf-8');
  if (req.url !== '/api/jobs') return send(404, '{"error":"Not found"}');
  if (req.method === 'GET') return send(200, JSON.stringify(read()));
  if (req.method !== 'PUT' || req.headers['content-type'] !== 'application/json') return send(405, '{"error":"Not allowed"}');

  let body = '';
  req.on('data', chunk => {
    body += chunk;
    if (body.length > 1e6) req.destroy();
  });
  req.on('end', () => {
    try {
      const jobs = JSON.parse(body);
      if (!Array.isArray(jobs)) throw new Error();
      fs.writeFileSync(DATA, JSON.stringify(jobs, null, 2));
      send(200, '{"ok":true}');
    } catch {
      send(400, '{"error":"Invalid data"}');
    }
  });
}).listen(3000, '127.0.0.1', () => console.log('Open http://localhost:3000'));
