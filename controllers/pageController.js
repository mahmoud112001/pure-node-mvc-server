

const fs            = require('fs');
const path          = require('path');
const querystring   = require('querystring');
const { renderTemplate } = require('../models/templateEngine');


function sendHTML(res, statusCode, html) {
  res.writeHead(statusCode, { 'Content-Type': 'text/html; charset=utf-8' });
  res.write(html);
  res.end();
}


function homePage(req, res) {
  const html = renderTemplate('home', {
    activeHome:    'nav__link--active',   
    activeContact: '',                   
  });
  sendHTML(res, 200, html);
}


function contactPage(req, res) {
  const html = renderTemplate('contact', {
    activeHome:    '',
    activeContact: 'nav__link--active',
  });
  sendHTML(res, 200, html);
}


function handleContact(req, res) {
  let body = '';  


  req.on('data', (chunk) => {

    body += chunk.toString();
  });

  req.on('end', () => {

    const { name, phone, email, message } = querystring.parse(body);


    const fileContent = [
      `Name    : ${name}`,
      `Phone   : ${phone}`,
      `Email   : ${email}`,
      `Message : ${message}`,
      `Date    : ${new Date().toLocaleString()}`,
    ].join('\n');

    const dataDir  = path.join(__dirname, '..', 'data');
    const filePath = path.join(dataDir, `${phone}.txt`);

  
    if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);

    fs.writeFileSync(filePath, fileContent, 'utf8');

    res.writeHead(302, { Location: '/feedback' });
    res.end();
  });
}

function feedbackPage(req, res) {
  const html = renderTemplate('feedback', {
    activeHome:    '',
    activeContact: '',
  });
  sendHTML(res, 200, html);
}


function notFoundPage(req, res) {
  const html = renderTemplate('404', {
    activeHome:    '',
    activeContact: '',
  });
  sendHTML(res, 404, html);
}

module.exports = { homePage, contactPage, handleContact, feedbackPage, notFoundPage };
