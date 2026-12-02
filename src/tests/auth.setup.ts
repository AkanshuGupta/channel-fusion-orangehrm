import { test as setup } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { DashboardPage } from '../pages/dashboard.page';
import { LoginPage } from '../pages/login.page';

const authFile = '.auth/admin.json';

function requiredCredential(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is required. Add it to the .env file.`);
  }
  return value;
}

setup('authenticate', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(
    requiredCredential('ORANGEHRM_USERNAME'),
    requiredCredential('ORANGEHRM_PASSWORD'),
  );
  await new DashboardPage(page).expectLoaded();

  await mkdir(dirname(authFile), { recursive: true });
  await page.context().storageState({ path: authFile });
});
