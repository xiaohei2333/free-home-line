// Optional boot wrapper: when LINES_JSON is provided (inline line
// config), serve it on 127.0.0.1 and point CONFIG_URL at it, then boot
// index.js unchanged. CONFIG_URL mode works exactly as before.
const http = require('http');
if (process.env.LINES_JSON && !process.env.CONFIG_URL) {
  const srv = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(process.env.LINES_JSON);
  });
  srv.listen(0, '127.0.0.1', () => {
    process.env.CONFIG_URL = `http://127.0.0.1:${srv.address().port}/lines.json`;
    require('./index.js');
  });
} else {
  require('./index.js');
}
