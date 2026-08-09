const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const port = Number(process.env.PORT) || 3000;
const publicDirectory = path.join(__dirname, 'public');
const fontDirectory = path.join(__dirname, 'node_modules', '@fontsource');
const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2'
};

function getFilePath(requestUrl) {
  const pathName = new URL(requestUrl, 'http://localhost').pathname;
  if (pathName.startsWith('/vendor/fonts/')) return getFontPath(pathName);
  const fileName = pathName === '/' ? 'index.html' : pathName;
  return path.join(publicDirectory, path.normalize(fileName));
}

function getFontPath(pathName) {
  const fileName = pathName.replace('/vendor/fonts/', '');
  return path.join(fontDirectory, path.normalize(fileName));
}

function isWithinDirectory(filePath, directory) {
  const relativePath = path.relative(directory, filePath);
  return !relativePath.startsWith('..') && !path.isAbsolute(relativePath);
}

function isServedFile(filePath) {
  return isWithinDirectory(filePath, publicDirectory) || isWithinDirectory(filePath, fontDirectory);
}

function sendFile(response, filePath) {
  const extension = path.extname(filePath);
  const contentType = contentTypes[extension] || 'application/octet-stream';
  response.writeHead(200, { 'Content-Type': contentType });
  fs.createReadStream(filePath).pipe(response);
}

function handleRequest(request, response) {
  const filePath = getFilePath(request.url);
  if (!isServedFile(filePath) || !fs.existsSync(filePath)) {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return response.end('Not found');
  }
  return sendFile(response, filePath);
}

http.createServer(handleRequest).listen(port, () => {
  console.log(`Poké Memory runs at http://localhost:${port}`);
});
