import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://racanaa.energy/login');
  //await page.getByRole('textbox', { name: 'Email address' }).fill('kirankumar.yadav@racanaa.com');
  await page.getByLabel('email').fill('kirankumar.yadav@racanaa.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('Kiran@123');
  //await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByLabel('Sign in').click();
  await page.getByText('submit').click();
  await page.getByRole('button', { name: 'Open user menu' }).click();
  await page.getByRole('menuitem', { name: 'Sign out' }).click();

  
});