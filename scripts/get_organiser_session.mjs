import { chromium } from '@playwright/test';

const baseURL = (process.env.BASE_URL || 'http://localhost:8000').replace('127.0.0.1', 'localhost');
const email = process.env.ORGANISER_EMAIL;
const password = process.env.ORGANISER_PASSWORD;
if (!email || !password) throw new Error('Organiser credentials must be provided via environment variables.');
const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(baseURL + '/orga/login/');
  await page.locator('input[name="login_email"]').fill(email);
  await page.locator('input[name="login_password"]').fill(password);
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.locator('input[name="login_email"]').waitFor({ state: 'hidden', timeout: 15000 });
  const cookie = (await context.cookies()).find((item) => item.name === 'pretalx_session');
  if (!cookie?.value) throw new Error('Authenticated session cookie was not issued.');
  process.stdout.write(cookie.value);
  await context.close();
} finally { await browser.close(); }
