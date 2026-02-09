import { expect } from '@playwright/test';

class basePage {
  constructor(page) {
    this.page = page;
  }

  async open(url) {
    await this.page.goto(url);
  }

  async getTitle() {
    return await this.page.title();
  }

  async pause() {
    await this.page.pause();
  }

  async getURL() {
    return this.page.url();
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('domcontentloaded');
  }

  async waitAndClick(selector) {
    await this.page.locator(selector).click();
  }

  async waitAndHardClick(selector) {
    await this.page.locator(selector).click({ force: true });
  }

  async keyPress(selector, key) {
    await this.page.press(selector, key);
  }

  async waitAndFill(selector, text) {
    await this.page.locator(selector).fill(text);
  }

  async takeScreenshot(name = 'MyScreenshot.png') {
    expect(await this.page.screenshot()).toMatchSnapshot(name);
  }

  async verifyElementText(selector, expectedText) {
    const text = await this.page.locator(selector).textContent();
    expect(text.trim()).toBe(expectedText);
  }

  async verifyElementContainsText(selector, expectedText) {
    await expect(this.page.locator(selector)).toContainText(expectedText);
  }

  async verifyJSElementValue(selector, expectedValue) {
    const value = await this.page.$eval(selector, el => el.value);
    expect(value.trim()).toBe(expectedValue);
  }

  async selectValueFromDropdown(selector, value) {
    await this.page.locator(selector).selectOption({ value });
  }

  async verifyElementAttribute(selector, attribute, value) {
    const attrValue = await this.page.getAttribute(selector, attribute);
    expect(attrValue).toBe(value);
  }

  async getFirstElementFromList(selector) {
    return await this.page.locator(selector).first().textContent();
  }

  async getLastElementFromList(selector) {
    return await this.page.locator(selector).last().textContent();
  }

  async clickAllElements(selector) {
    const elements = this.page.locator(selector);
    const count = await elements.count();
    for (let i = 0; i < count; i++) {
      await elements.nth(i).click();
    }
  }
  /*async isElementVisible(selector, errorMessage) {
    try {
      await expect(this.page.locator(selector)).toBeVisible();
    } catch {
      throw new Error(errorMessage);
    }
  }*/

  async isElementVisible(selector, errorMessage) 
  {
  try 
  {
    await expect(this.page.locator(selector)).toBeVisible({ timeout: 10000 });
  } catch (error) {
    throw new Error(`${errorMessage}\n\nPlaywright error:\n${error.message}`);
  }
  }


  async isElementNotVisible(selector) {
    await expect(this.page.locator(selector)).toBeHidden();
  }

  async isElementEnabled(selector, errorMessage) {
    try {
      await expect(this.page.locator(selector)).toBeEnabled();
    } catch {
      throw new Error(errorMessage);
    }
  }

  async isElementChecked(selector, errorMessage) {
    try {
      await expect(this.page.locator(selector)).toBeChecked();
    } catch {
      throw new Error(errorMessage);
    }
  }
}

export default basePage;
