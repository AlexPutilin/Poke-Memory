const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const port = Number(process.env.PORT) || 3000;
const publicDirectory = path.join(__dirname, 'public');
const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml'
};

function getFilePath(requestUrl) {
  const pathName = new URL(requestUrl, 'http://localhost').pathname;
  const fileName = pathName === '/' ? 'index.html' : pathName;
  return path.join(publicDirectory, path.normalize(fileName));
}

function isPublicFile(filePath) {
  const relativePath = path.relative(publicDirectory, filePath);
  return !relativePath.startsWith('..') && !path.isAbsolute(relativePath);
}

function sendFile(response, filePath) {
  const extension = path.extname(filePath);
  const contentType = contentTypes[extension] || 'application/octet-stream';
  response.writeHead(200, { 'Content-Type': contentType });
  fs.createReadStream(filePath).pipe(response);
}

function handleRequest(request, response) {
  const filePath = getFilePath(request.url);
  if (!isPublicFile(filePath) || !fs.existsSync(filePath)) {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return response.end('Not found');
  }
  return sendFile(response, filePath);
}

http.createServer(handleRequest).listen(port, () => {
  console.log(`Poké Memory runs at http://localhost:${port}`);
});
