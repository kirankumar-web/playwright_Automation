import basePage from './basepage';
import { baseUrl,username1,password1,headline } from '../config1.js';
import {
  loginlogo,
  username,
  password,
  signIn_btn,
  forgot_PWlink,
  loginHeadline,
} from '../pageobjects/loginpageLocators';


class loginPage extends basePage {
  constructor(page) {
    super(page);
  }

  async openApp() {
    await this.open('https://racanaa.energy/login');
    await this.waitForPageLoad();
  }

  async loginLogoVisible() {
    await this.isElementVisible(loginlogo, 'Login logo not visible');
  }

  async usernameFieldVisible() {
    await this.isElementVisible(username, 'Username field not visible');
  }

  async passwordFieldVisible() {
    await this.isElementVisible(password, 'Password field not visible');
  }

  async forgotPasswordVisible() {
    await this.isElementVisible(forgot_PWlink, 'Forgot password link not visible');
    await this.isElementEnabled(forgot_PWlink, 'Forgot password link not enabled');
  }

  async loginButtonEnabled() {
    await this.isElementEnabled(signIn_btn, 'Login button not enabled');
  }

  async validateElementText()
  {
    await this.verifyElementText(loginHeadline, headline);
    
  }
  async validateElementText(selector, expectedText) {
  await this.verifyElementText(selector, expectedText);
}


  async loginAsEmployee() {
    await this.waitAndFill(username, username1);
    await this.waitAndFill(password, password1);
    await this.waitAndClick(signIn_btn);
  }

  async loginAsMCDLClient() {
    await this.waitAndFill(username, 'ykiranyadav.in@gmail.com');
    await this.waitAndFill(password, password1);
    await this.waitAndClick(signIn_btn);
  }

  async loginAsRebelClient() {
    await this.waitAndFill(username, 'kirankumaryadav84@gmail.com');
    await this.waitAndFill(password, password1);
    await this.waitAndClick(signIn_btn);
  }
}

export default loginPage;
