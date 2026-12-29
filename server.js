const http = require('node:http');
const fs = require('node:fs');
const types = new Map([
  ['index.html','text/html'], ['style.css','text/css'],
  ['app.js','text/javascript'], ['assets/cat.svg','image/svg+xml']
]);
const base = '/redcats-lab/';
const port = Number(process.argv[2] || 4173);
http.createServer((req,res) => {
  const path = req.url.split('?')[0];
  if (path === '/' || path === base.slice(0,-1)) {
    return res.writeHead(302,{Location:base}).end();
  }
  const file = path.slice(base.length) || 'index.html';
  if (!path.startsWith(base) || !types.has(file)) return res.writeHead(404).end();
  fs.readFile(file,(err,data) => {
    if (err) return res.writeHead(500).end();
    res.writeHead(200,{'Content-Type':types.get(file)+'; charset=utf-8'}).end(data);
  });
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port+base));
