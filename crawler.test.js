const { crawl } = require('./crawler');

test('crawl fetches content from a valid URL', async () => {
  const data = await crawl('https://example.com');
  expect(data).toContain('Example Domain');
});
