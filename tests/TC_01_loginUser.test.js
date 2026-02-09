import { test, expect } from '../Testfixtures/fixture';
import { baseUrl, headline } from '../config1.js';

test.describe.parallel(
  '@smoke: Login as an Employee',
  () => {
    test('login as an Employee', async ({ loginpage }) => {
      await loginpage.openApp();
      await loginpage.loginLogoVisible();

      expect(await loginpage.validateElementText()).toBe("Racanaa Energy");
      expect(await loginpage.validateElementText()).toBe(headline);

      //await loginpage.validateElementText(loginHeadline, headline);

      //await loginpage.validateElementText(loginHeadline, headline);
      expect(await loginpage.getURL()).toContain(baseUrl);
    });
  }
);

