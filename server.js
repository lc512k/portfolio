const http = require('node:http');
const fs = require('node:fs/promises');

const files = new Map([
  ['/index.html', 'text/html'],
  ['/styles.css', 'text/css'],
  ['/main.js', 'text/javascript'],
]);

http.createServer(async (req, res) => {
  const path = req.url.split('?')[0];
  const file = path === '/' ? '/index.html' : path;

  if (!files.has(file)) {
    res.writeHead(404);
    return res.end('Not found');
  }

  try {
    const content = await fs.readFile(__dirname + '/public' + file);
    res.writeHead(200, { 'Content-Type': files.get(file) + '; charset=utf-8' });
    res.end(content);
  } catch (error) {
    console.error(error);
    res.writeHead(500);
    res.end('Could not read file');
  }
}).listen(3000, () => console.log('Listening on port 3000'));
