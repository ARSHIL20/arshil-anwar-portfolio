import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { majorProjects } from '../data/projects';

test('home loads and provides keyboard, section and outbound navigation', async ({ page }) => {
  const failures: string[] = [];
  page.on('pageerror', (error) => failures.push(error.message));
  page.on('response', (response) => {
    if (response.status() >= 400 && response.url().includes('127.0.0.1')) failures.push(response.url());
  });
  await page.goto('/', { waitUntil: 'networkidle' });
  await expect(page.locator('h1')).toHaveText('Arshil Anwar');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await page.getByRole('button', { name: 'Open site menu' }).click();
  const menu = page.getByRole('navigation', { name: 'All sections' });
  for (const name of ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Education', 'Hackathons', 'Certificates', 'Contact']) {
    await expect(menu.getByRole('link', { name, exact: true })).toBeVisible();
  }
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Open site menu' })).toBeFocused();
  await expect(page.getByRole('navigation', { name: 'Footer' }).getByRole('link', { name: 'GitHub' }))
    .toHaveAttribute('href', 'https://github.com/ARSHIL20');
  expect(failures).toEqual([]);
});

test('mobile navigation and reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/', { waitUntil: 'networkidle' });
  await expect(page.getByRole('button', { name: 'Use dark theme' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Open site menu' }).click();
  await page.getByRole('navigation', { name: 'All sections' }).getByRole('link', { name: 'Projects' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.getByRole('heading', { name: 'Projects.' })).toBeVisible();
  await expect(page.locator('#achievements')).toHaveCount(0);
  await expect(page.locator('#atmosphere canvas, #projects canvas')).toHaveCount(0);
});

test('Elias and keyboard-accessible skills controls', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Meet Arshil' }).click();
  const dialog = page.getByRole('dialog', { name: 'Meet Arshil' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText('Featured project', { exact: true })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Meet Arshil' })).toBeFocused();
  await page.getByRole('tab', { name: 'Frontend' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Backend & APIs' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel', { name: 'Backend & APIs' }).getByText('FastAPI', { exact: true })).toBeVisible();
  await expect(page.locator('#skills').getByText(/See how I used it/)).toHaveCount(0);
});

test('major case studies, minor project filters and screenshot gallery', async ({ page }) => {
  await page.goto('/#projects');
  await page.getByRole('tab', { name: 'Minor' }).click();
  await page.getByRole('combobox', { name: 'Category', exact: true }).selectOption('Web Game · Audio');
  await expect(page.getByRole('heading', { name: /Chaos Click/ })).toBeVisible();
  await expect(page.locator('#projects').getByRole('link', { name: /Read case study/ }).first()).toBeVisible();
  await expect(page.getByRole('heading', { name: 'AccessPath' })).toHaveCount(0);
  await page.getByRole('combobox', { name: 'Technology', exact: true }).selectOption('Firebase');
  await expect(page.getByRole('status').filter({ hasText: 'No projects match' })).toBeVisible();
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await expect(page.locator('#contact').getByRole('link', { name: /LinkedIn/ })).toBeVisible();
  await expect(page.locator('#contact').getByRole('link', { name: /GitHub/ })).toBeVisible();
  await expect(page.locator('#education')).not.toContainText(/Percentage|77\.7%|61\.00%|73\.50%/);

  for (const project of majorProjects) {
    await page.goto(`/projects/${project.slug}`);
    await expect(page.getByRole('heading', { level: 1, name: project.name })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Architecture', exact: true })).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Case studies' })).toBeVisible();
  }
  await page.goto('/projects/bis-saathi');
  const gallery = page.getByRole('button', { name: 'View project gallery' });
  await gallery.click();
  await expect(page.getByRole('dialog', { name: 'BIS-Saathi gallery' })).toBeVisible();
  await page.getByRole('button', { name: 'Next image' }).click();
  await expect(page.getByText(/2 of 3/)).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(gallery).toBeFocused();
});

test('verified certificate opens from the accessible list and animating folder', async ({ page }) => {
  await page.goto('/#certificates', { waitUntil: 'networkidle' });
  const listButton = page.getByRole('button', { name: 'Software Testing', exact: true }).last();
  await listButton.click();
  const dialog = page.getByRole('dialog', { name: 'Software Testing' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('link', { name: 'Open PDF' })).toHaveAttribute('href', /Software-Testing\.pdf$/);
  await dialog.getByRole('button', { name: 'Zoom preview' }).click();
  await expect(dialog.getByRole('button', { name: 'Fit preview' })).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('Escape');
  await expect(listButton).toBeFocused();
  const cert = page.locator('#certificates');
  const folder = cert.getByRole('button', { name: /Android Development/ }).first();
  await expect(folder).toBeVisible();
  await folder.click();
  const file = cert.getByRole('button', { name: /Android App Development/ }).first();
  await expect(file).toBeVisible();
  await file.click();
  await expect(page.getByRole('dialog', { name: 'Android App Development' })).toBeVisible();
  await page.keyboard.press('Escape');
  const hackathonDeck = cert.getByRole('region', { name: 'Hackathon certificates 3D flip carousel' });
  await expect(hackathonDeck).toBeVisible();
  await hackathonDeck.getByRole('button', { name: 'Next slide' }).click();
  await expect(hackathonDeck.getByText('02 / 03')).toBeVisible();
});

test('pure blue sky with moving clouds, interactive cloud mixing and WebGL fallback', async ({ page }) => {
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type, ...args) {
      if (String(type).startsWith('webgl')) return null;
      return Reflect.apply(get, this, [type, ...args]);
    } as typeof get;
  });
  await page.goto('/');
  const atmosphere = page.locator('#atmosphere');
  await expect(atmosphere.locator('[data-motion="on"]')).toBeVisible();
  await expect(atmosphere.locator('video')).toHaveCount(0);
  await expect(atmosphere.locator('img[src*="ocean%2F"]')).toHaveCount(0);
  await expect(atmosphere.locator('img[src*="sky%2Fday.webp"]')).toBeAttached();
  await expect(atmosphere.locator('img[src*="clouds%2F"]')).toHaveCount(0);
  await expect(page.locator('#atmosphere canvas')).toHaveCount(0);
  const hero = page.locator('#home');
  const box = await hero.boundingBox();
  if (!box) throw new Error('Hero layout unavailable');
  await page.mouse.click(box.x + box.width * 0.25, box.y + box.height * 0.28);
  await expect.poll(() => page.locator('[style*="--mix-x"]').count()).toBe(1);
});

test('contact validation and server errors are accurate', async ({ page, request }) => {
  await page.goto('/#contact', { waitUntil: 'networkidle' });
  const send = page.getByRole('button', { name: 'Send message' });
  await send.click();
  await expect(page.getByText('Enter your full name.')).toBeVisible();
  await page.getByRole('textbox', { name: 'Full name' }).fill('Test Visitor');
  await page.getByRole('textbox', { name: 'Email address' }).fill('visitor@example.com');
  await page.getByRole('textbox', { name: 'Subject' }).fill('Product Collaboration');
  await page.getByRole('textbox', { name: 'Message', exact: true }).fill('I would like to ask about a prototype.');
  await send.click();
  await expect(page.getByRole('status').filter({ hasText: 'Your message is ready to send' })).toBeVisible();
  await expect(page.getByRole('link', { name: /Send via Gmail/ })).toHaveAttribute('href', /mail\.google\.com/);
  await expect(page.getByRole('link', { name: /Open Email App/ })).toHaveAttribute('href', /mailto:arshilanwar8799@gmail\.com/);
  await expect(page.getByRole('button', { name: /Copy message/ })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Subject' })).toHaveValue('Product Collaboration');

  expect((await request.post('/api/contact', { data: {} })).status()).toBe(400);
  expect((await request.post('/api/contact', { data: 'not json', headers: { 'Content-Type': 'text/plain' } })).status()).toBe(415);
  expect((await request.post('/api/contact', { data: { message: 'x'.repeat(17000) } })).status()).toBe(413);
  expect((await request.post('/api/contact', { data: {}, headers: { Origin: 'https://example.com' } })).status()).toBe(403);
});

test('missing routes, resume, robots, sitemap and social image respond correctly', async ({ page, request }) => {
  expect((await page.goto('/projects/unknown-example'))?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Page unavailable.' })).toBeVisible();
  expect((await page.goto('/resume'))?.status()).toBe(200);
  await expect(page.getByRole('heading', { name: 'Resume' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Back to portfolio' })).toHaveAttribute('href', '/');
  await expect(page.getByRole('link', { name: 'Download PDF' })).toHaveAttribute('href', '/Arshil-Anwar-Resume.pdf');
  const resumeMainLayout = await page.locator('#main-content').evaluate((main) => {
    const h1 = main.querySelector('h1');
    const back = main.querySelector('.resume-back');
    if (!h1 || !back) return null;
    return { mainX: main.getBoundingClientRect().x, h1X: h1.getBoundingClientRect().x, backX: back.getBoundingClientRect().x };
  });
  expect(resumeMainLayout).toBeTruthy();
  expect(resumeMainLayout!.h1X - resumeMainLayout!.mainX).toBeGreaterThanOrEqual(16);
  expect(resumeMainLayout!.backX - resumeMainLayout!.mainX).toBeGreaterThanOrEqual(16);

  const homeResponse = await request.get('/');
  expect(homeResponse.headers()['x-content-type-options']).toBe('nosniff');
  expect(homeResponse.headers()['x-frame-options']).toBe('SAMEORIGIN');
  expect(homeResponse.headers()['content-security-policy']).toContain("default-src 'self'");
  expect(homeResponse.headers()['content-security-policy']).not.toContain("'unsafe-eval'");

  await page.goto('/projects/bis-saathi');
  await expect(page.getByRole('link', { name: 'Live demo' })).toHaveAttribute('rel', /noopener/);
  await expect(page.getByRole('link', { name: 'View source' })).toHaveAttribute('rel', /noopener/);

  await page.goto('/projects/chaos-click');
  await expect(page.getByRole('heading', { level: 1, name: /Chaos Click/ })).toBeVisible();

  for (const path of ['/Arshil-Anwar-Resume.pdf', '/sitemap.xml', '/robots.txt', '/opengraph-image.jpg', '/icon.png']) {
    expect((await request.get(path)).ok()).toBe(true);
  }
});

for (const [width, height] of [
  [320, 568], [360, 800], [375, 812], [390, 844], [393, 852], [412, 915], [430, 932], [480, 854],
  [540, 720], [600, 960], [640, 360], [667, 375], [768, 1024], [820, 1180], [844, 390], [912, 1368],
  [1024, 768], [1280, 720], [1366, 768], [1440, 900], [1536, 864], [1920, 1080], [2560, 1440], [3440, 1440], [3840, 2160],
]) {
  test(`layout fits ${width} × ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('h1')).toBeVisible();
    const full = await page.locator('body').evaluate((body) => body.scrollWidth);
    expect(full).toBeLessThanOrEqual(width);
    const bounds = await page.evaluate((vw) => {
      const h1 = document.querySelector('h1');
      const r = h1?.getBoundingClientRect();
      const overflowingLinks = [...document.querySelectorAll('#home a, #home button, #contact input, #contact textarea')].filter((el) => {
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || el.closest('.visually-hidden')) return false;
        const b = el.getBoundingClientRect();
        return b.width > 0 && (b.right > vw + 1 || b.left < -1);
      }).length;
      return { h1Ok: Boolean(r && r.height > 0 && r.x >= 0 && r.x + r.width <= vw + 1), overflowingLinks };
    }, width);
    expect(bounds.h1Ok).toBeTruthy();
    expect(bounds.overflowingLinks).toBe(0);
  });
}

test('contact form handles offline network failure without false success', async ({ page }) => {
  await page.route('**/api/contact', (route) => route.abort());
  await page.goto('/#contact', { waitUntil: 'networkidle' });
  await page.getByRole('textbox', { name: 'Full name' }).fill('Network Test');
  await page.getByRole('textbox', { name: 'Email address' }).fill('net@example.com');
  await page.getByRole('textbox', { name: 'Subject' }).fill('Offline Fallback');
  await page.getByRole('textbox', { name: 'Message', exact: true }).fill('Testing graceful offline fallback behavior.');
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Could not reach the message service' })).toBeVisible();
  await expect(page.getByRole('link', { name: /Send via Gmail/ })).toBeVisible();
  await expect(page.getByText('Your message has been sent.')).toHaveCount(0);
});

test('home, case study, and resume pass automated WCAG A/AA checks', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const path of ['/', '/projects/bis-saathi', '/resume']) {
    await page.goto(path);
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(result.violations.map(({ id, nodes }) => ({ id, nodes: nodes.map(({ target }) => target) }))).toEqual([]);
  }
});

test.describe('touch sky', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  test('a tap mixes clouds and native page scroll continues', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#atmosphere [data-motion="on"]')).toBeVisible();
    await page.touchscreen.tap(64, 580);
    await expect.poll(() => page.locator('[style*="--mix-x"]').count()).toBe(1);
    await page.evaluate(() => window.scrollTo(0, 1340));
    await page.waitForFunction(() => window.scrollY >= 1340);
  });
});

test('contact endpoint returns a bounded rate-limit response', async ({ request }) => {
  let status = 0;
  for (let i = 0; i < 42 && status !== 429; i += 1) {
    const response = await request.post('/api/contact', { data: {} });
    status = response.status();
    if (status === 429) expect(response.headers()['retry-after']).toBe('60');
  }
  expect(status).toBe(429);
});
