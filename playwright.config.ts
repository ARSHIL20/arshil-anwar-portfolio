import { defineConfig, devices } from '@playwright/test';

const port = 3177;
export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  fullyParallel: false,
  workers: 1,
  use: {
    ...devices['Desktop Chrome'],
    browserName: 'chromium',
    baseURL: `http://127.0.0.1:${port}`,
    colorScheme: 'light',
    launchOptions: {
      ...(process.env.PORTFOLIO_CHROMIUM ? { executablePath: process.env.PORTFOLIO_CHROMIUM } : {}),
      args: ['--no-sandbox', '--enable-unsafe-swiftshader'],
    },
  },
  webServer: {
    command: `npm run start -- --hostname 127.0.0.1 --port ${port}`,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: false,
    timeout: 30000,
    env: { RESEND_API_KEY: '', CONTACT_FROM_EMAIL: '', CONTACT_TO_EMAIL: '', WEB3FORMS_ACCESS_KEY: '' },
  },
});
