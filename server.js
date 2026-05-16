

const http = require('http');  
const fs   = require('fs');     
const path = require('path');   


const {
  homePage,
  contactPage,
  handleContact,
  feedbackPage,
  notFoundPage,
} = require('./controllers/pageController');


const PORT     = 3000;
const HOSTNAME = '127.0.0.1';   


function serveStatic(req, res) {


  if (!req.url.startsWith('/public/')) return false;
  const filePath = path.join(__dirname, req.url);
  if (!fs.existsSync(filePath)) return false;

 
  const ext = path.extname(filePath);
  const mimeTypes = {
    '.css'  : 'text/css',
    '.png'  : 'image/png',
    '.jpg'  : 'image/jpeg',
    '.jpeg' : 'image/jpeg',
    '.svg'  : 'image/svg+xml',
    '.ico'  : 'image/x-icon',
  };
  const contentType = mimeTypes[ext] || 'application/octet-stream';


  res.setHeader('Content-Type', contentType);
  res.writeHead(200);
  fs.createReadStream(filePath).pipe(res);

  return true; 
}

function router(req, res) {
  const { method, url } = req;

  // Strip query string from URL for clean matching
  const pathname = url.split('?')[0];

  if (serveStatic(req, res)) return;

  if (method === 'GET'  && pathname === '/')          return homePage(req, res);
  if (method === 'GET'  && pathname === '/contact')   return contactPage(req, res);
  if (method === 'POST' && pathname === '/contact')   return handleContact(req, res);
  if (method === 'GET'  && pathname === '/feedback')  return feedbackPage(req, res);


  notFoundPage(req, res);
}

const server = http.createServer(router);

server.listen(PORT, HOSTNAME, () => {
  console.log(`Listening on http://${HOSTNAME}:${PORT}`);
});
