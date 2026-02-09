import { test as base, expect } from '@playwright/test';
import LoginPage from '../pages/loginpage';

export const test = base.extend({
  loginpage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
});

export { expect };
