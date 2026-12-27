import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const width of [320, 390, 768, 1024, 1280, 1600, 1920]) {
  test(`Home layout, assets and accessibility at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    expect(overflow).toBe(false);
    for (const section of ['#proyectos', '#habilidades', '#sobre-mi', '#contacto']) {
      await page.locator(section).scrollIntoViewIfNeeded();
    }
    const images = await page
      .locator('img')
      .evaluateAll((items) => items.map((item) => item.complete && item.naturalWidth > 0));
    expect(images.every(Boolean)).toBe(true);
    expect(
      (await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations,
    ).toEqual([]);
    expect(errors).toEqual([]);
    await page.screenshot({ path: `test-results/home-${width}.png`, fullPage: true });
  });
}

for (const slug of ['aethde', 'jose-vale', 'nereida', 'viaja']) {
  test(`Direct project URL and mobile layout: ${slug}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/proyectos/${slug}/`);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.getByRole('link', { name: 'Resultado', exact: true }).click();
    await expect(page.locator('#resultado')).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(
      (await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations,
    ).toEqual([]);
    await page.screenshot({ path: `test-results/${slug}-390.png`, fullPage: true });
  });
}

test('Contact uses only direct links', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('form,.orbit-controls')).toHaveCount(0);
  for (const area of ['.hero-actions', '.site-footer']) {
    const links = page.locator(area + ' a.social');
    await expect(links).toHaveCount(3);
    await expect(links.nth(0)).toHaveAttribute('href', 'mailto:salgadodieguezaymar@gmail.com');
    await expect(links.nth(1)).toHaveAttribute('href', /linkedin.com\/in\/aymar-salgado-dieguez/);
    await expect(links.nth(2)).toHaveAttribute('href', 'https://github.com/aymardieguez');
  }
});
test('Mobile menu closes with Escape and the sculpture starts automatically', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Menú' });
  await menu.click();
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await expect(menu).toBeFocused();
  await expect(page.locator('canvas')).toBeVisible();
  await expect(page.locator('.sculpture button')).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('canvas')).toBeHidden();
  await expect(page.locator('.sculpture picture')).toHaveCSS('opacity', '1');
});

test('Reduced motion and no-JS preserve access to content and contact', async ({ browser }) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    reducedMotion: 'reduce',
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4173/');
  await expect(page.getByRole('navigation', { name: 'Principal' })).toBeVisible();
  await expect(
    page.locator('.hero-actions').getByRole('link', { name: 'Escribir un correo' }),
  ).toHaveAttribute('href', /^mailto:/);
  await expect(page.getByRole('heading', { name: 'Proyectos destacados' })).toBeVisible();
  await context.close();
});

for (const width of [320, 390, 768, 1024, 1280, 1600, 1920]) {
  test(`Project deck links and navigation at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/#proyectos');
    await expect(page.locator('.project')).toHaveCount(4);
    await expect(page.locator('#servicios,.service-faq')).toHaveCount(0);
    for (const slug of ['aethde', 'viaja', 'jose-vale', 'nereida']) {
      const link = page.locator(`.project-visual[href="/proyectos/${slug}/"]`);
      await link.scrollIntoViewIfNeeded();
      await expect(link).toBeInViewport();
      await link.click({ timeout: 5000 });
      await expect(page.locator('.case-header h1')).toBeVisible();
      await page.locator('.back-link').click();
      await expect(page.locator('#proyectos')).toBeVisible();
    }
  });
}

test('All technology icons are rendered', async ({ page }) => {
  await page.goto('/#habilidades');
  await expect(page.locator('.skill-row li')).toHaveCount(8);
  await expect
    .poll(() =>
      page
        .locator('.skill-row use')
        .evaluateAll((nodes) => nodes.filter((n) => n.getBBox().width > 0).length),
    )
    .toBe(8);
});
test('Reduced motion keeps a static poster', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.sculpture canvas')).toBeHidden();
  await expect(page.locator('.sculpture img')).toBeVisible();
});
for (const width of [390, 1280]) {
  test(`Scroll reveals run once and release transforms at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    const heading = page.locator('#proyectos h2');
    await expect(heading).toHaveClass(/motion-pending/);
    await heading.evaluate((element) => {
      element.addEventListener('animationstart', () => {
        element.dataset.animationRuns = String(Number(element.dataset.animationRuns || 0) + 1);
      });
    });
    await heading.scrollIntoViewIfNeeded();
    await expect(heading).toHaveAttribute('data-animation-runs', '1');
    await expect(heading).not.toHaveClass(/motion-pending|motion-enter/);
    await expect(heading).toHaveCSS('transform', 'none');
    await page.locator('#contacto').scrollIntoViewIfNeeded();
    await heading.scrollIntoViewIfNeeded();
    await expect(heading).toHaveAttribute('data-animation-runs', '1');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(page.locator('.motion-pending, .motion-enter')).toHaveCount(0);
    await expect(page.locator('.project').first()).toHaveCSS('animation-name', 'none');
  });
}

test('Portrait opens on touch and keyboard and closes with Escape', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, hasTouch: true, viewport: { width: 320, height: 680 } });
  await page.goto('/');
  const portrait = page.locator('.portrait');
  await portrait.tap();
  await expect(portrait).toHaveAttribute('aria-expanded', 'true');
  await portrait.tap();
  await expect(portrait).toHaveAttribute('aria-expanded', 'false');
  await portrait.press('Enter');
  await expect(portrait).toHaveAttribute('aria-expanded', 'true');
  await portrait.press('Escape');
  await expect(portrait).toHaveAttribute('aria-expanded', 'false');
  await page.close();
});
