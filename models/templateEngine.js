
const fs   = require('fs');
const path = require('path');


function renderTemplate(viewName, data = {}) {

  const filePath = path.join(__dirname, '..', 'views', `${viewName}.html`);

  let template = fs.readFileSync(filePath, 'utf8');

  Object.keys(data).forEach((key) => {
    const placeholder = new RegExp(`{{${key}}}`, 'g');
    template = template.replace(placeholder, data[key]);
  });

  return template;
}

module.exports = { renderTemplate };
