process.env.PLAYWRIGHT_BROWSERS_PATH = '0';
const url = 'http://127.0.0.1:4185/redcats-lab/';
module.exports = {
  testDir: './tests',
  webServer: { command: 'node server.js 4185', url },
  use: { baseURL: url, browserName: 'chromium' }
};
