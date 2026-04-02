// Unit 3 & 4 Node.js Backend 
const http = require('http'); // Unit 3.23 Local server
const os = require('os');     // Unit 3.21 OS module
const fs = require('fs');     // Unit 3.22 File System
const url = require('url');   // Unit 4.24 URL module
const querystring = require('querystring'); // Unit 4.24 Querystring module

// Unit 4.25 Custom Module
const { logMessage } = require('./logger');

const port = 5000;

// Unit 3.20 - setTimeout and setInterval callbacks
setInterval(() => {
  logMessage('Server heartbeat signal (every 10m)...');
}, 600000);

const server = http.createServer((req, res) => {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // Parse URL (Unit 4.24)
  const parsedUrl = url.parse(req.url);
  const path = parsedUrl.pathname;
  const query = querystring.parse(parsedUrl.query);

  if (path === '/api/sysinfo') {
    // Unit 3.21 CLI / SysInfo OS Module
    const sysInfo = {
      platform: os.platform(),
      release: os.release(),
      totalmem: os.totalmem(),
      freemem: os.freemem(),
      uptime: os.uptime()
    };
    logMessage('System info requested.');
    
    // Simulate delay for callback with setTimeout (Unit 3.20)
    setTimeout(() => {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(sysInfo));
    }, 500);
  }
  else if (path === '/api/save-contact' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk.toString());
    req.on('end', () => {
      // Unit 3.22 - Write to a file using fs module
      const logEntry = `\nContact at ${new Date().toISOString()}: ${body}`;
      fs.appendFile('messages.log', logEntry, (err) => {
        if (err) {
          res.writeHead(500);
          res.end(JSON.stringify({ error: 'Failed to save message' }));
          return;
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true }));
      });
    });
  } 
  else {
    // Unit 3.23 - HTML Response
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`<h1>Welcome to the Node.js API</h1><p>Running on Port ${port}</p>`);
  }
});

server.listen(port, () => {
  logMessage(`Server listening on port ${port}`);
});
