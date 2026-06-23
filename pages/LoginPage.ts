import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  private usernameInput = 'input[type="email"][placeholder="example@gmail.com"]';
  private passwordInput = 'input[type="password"][id^="app-text-field-Password-"]';
  private loginButton = '//*[@id="__nuxt"]/div/div/div/div/div[2]/div[2]/div/div[3]/form/div/div[2]/button';
  private forgotPasswordButton = '//*[@id="__nuxt"]/div/div/div/div/div[2]/div[2]/div/div[3]/form/div/div[2]/div[2]/a';
  private companyModal = '#selectCompanyModal';
  private companyOption = "getByText('Ownerdigix technology co. ltd')";
  private selectCompanyButton = '#selectCompanyBtn';
  private loginErrorMessage = '#loginError';

  async goto(url = '/login') {
    await this.page.goto(url);
  }

  async login(username: string, password: string) {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
  }

  async submitBlankLogin() {
    await this.page.click(this.loginButton);
  }

  async selectCompany() {
    await expect(this.page.getByText('Select Company')).toBeVisible();
    await this.page.getByText('Ownerdigix technology co. ltd').click();
    await this.page.getByRole('button', { name: 'Select' }).click();
  }

  async gotoForgotPassword() {
    await this.page.click(this.forgotPasswordButton);
  }

  async expectLoginError(message: string) {
    await expect(this.page.locator(this.loginErrorMessage)).toHaveText(message);
  }

  async expectLoginFormReady() {
    await expect(this.page.locator(this.usernameInput)).toBeDefined();
    await expect(this.page.locator(this.passwordInput)).toBeDefined();
    await expect(this.page.locator(this.loginButton)).toBeDefined();
    await expect(this.page.locator(this.forgotPasswordButton)).toBeDefined();
  }
}
