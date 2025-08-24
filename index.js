const { crawl } = require('./crawler');

(async () => {
  const url = process.argv[2] || 'https://example.com';
  const result = await crawl(url);
  console.log(result);
})();
