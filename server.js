const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
  // Log the request
  const logEntry = `${new Date().toISOString()} - ${req.method} - ${req.url}\n`;
  fs.appendFile('requests.log', logEntry, (err) => {
    if (err) console.error('Error writing to log:', err);
  });

  // Handle routes
  if (req.url === '/' && req.method === 'GET') {
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end('Welcome to the home page!');
  } else if (req.url === '/about' && req.method === 'GET') {
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end('About us page');
  } else if (req.url === '/contact' && req.method === 'GET') {
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end('Contact us page');
  } else {
    res.writeHead(404, {'Content-Type': 'text/plain'});
    res.end('Page not found');
  }
});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});