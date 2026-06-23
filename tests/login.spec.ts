import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import loginUsers from '../data/login-users.json';

const URLS = {
  URLlogin: 'https://brickvision-uat.azurewebsites.net/login',
  URLdashboard: 'https://brickvision-uat.azurewebsites.net/apps/dashboard'
};


test.describe('Authentication / Login', () => {
  // test.only('TC-LOGIN-001 login with valid account for single company', async ({ page }) => {
  //   const loginPage = new LoginPage(page);

  //   await loginPage.goto();
  //   await loginPage.login(
  //     process.env.SINGLE_COMPANY_USERNAME ?? loginUsers.singleCompanyUser.username,
  //     process.env.SINGLE_COMPANY_PASSWORD ?? loginUsers.singleCompanyUser.password,
  //   );
  //   await page.waitForURL('**/dashboard');

  //   await expect(page).toHaveURL(/\/dashboard/);
  // });

  test.only('TC-LOGIN-002 login with valid account for multiple companies', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto(URLS.URLlogin);
    await loginPage.login(
      process.env.MULTI_COMPANY_USERNAME ?? loginUsers.multiCompanyUser.username,
      process.env.MULTI_COMPANY_PASSWORD ?? loginUsers.multiCompanyUser.password,
    );
    await loginPage.selectCompany();
    await page.waitForURL('');

    await expect(page).toHaveURL(URLS.URLdashboard);
  });

  test('TC-LOGIN-003 required field validation', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.submitBlankLogin();

    await expect(page).toHaveURL(/\/login/);
  });

  test('TC-LOGIN-004 invalid credential validation', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(
      process.env.INVALID_USERNAME ?? loginUsers.invalidUser.username,
      process.env.INVALID_PASSWORD ?? loginUsers.invalidUser.password,
    );

    await loginPage.expectLoginError('Email or password is incorrect. Please try again.');
    await expect(page).toHaveURL(/\/login/);
  });

  test('TC-LOGIN-005 forgot password navigation', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.gotoForgotPassword();
    await page.waitForURL('**/forgot-password');

    await expect(page).toHaveURL(/\/forgot-password/);
  });

  test('TC-LOGIN-006 guest can access login page', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.expectLoginFormReady();
    await expect(page).toHaveURL(/\/login/);
  });
});
