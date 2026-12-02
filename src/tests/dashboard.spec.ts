import { expect, test } from '@playwright/test';
import { DashboardPage } from '../pages/dashboard.page';

test('authenticated user can view the dashboard', { tag: ['@smoke', '@regression'] }, async ({ page }) => {
  await page.goto('/web/index.php/dashboard/index');
  await new DashboardPage(page).expectLoaded();
});

test('dashboard side-panel menu matches its visual baseline', { tag: '@regression' }, async ({ page }) => {
  await page.goto('/web/index.php/dashboard/index');
  await new DashboardPage(page).expectLoaded();

  await expect(page.getByRole('navigation', { name: 'Sidepanel' }))
    .toHaveScreenshot('dashboard-side-panel.png');
});

test('dashboard header matches its visual baseline', { tag: '@regression' }, async ({ page }) => {
  await page.goto('/web/index.php/dashboard/index');
  await new DashboardPage(page).expectLoaded();

  const header = page.getByRole('banner');
  await expect(header).toHaveScreenshot('dashboard-header.png', {
    mask: [header.getByRole('img', { name: 'profile picture' })],
  });
});
