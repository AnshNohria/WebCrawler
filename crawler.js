const fetch = require('node-fetch');

async function crawl(url) {
  try {
    const response = await fetch(url);
    const text = await response.text();
    return text;
  } catch (error) {
    return `Error: ${error.message}`;
  }
}

module.exports = { crawl };
