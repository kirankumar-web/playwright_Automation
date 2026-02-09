import {test,expect} from '@playwright/test'
import { baseUrl,username1,password1 } from '../config1';
import {username,password,signIn_btn} from '../pageobjects/loginpageLocators'

test('demo test',async({page})=>{

    await page.goto(baseUrl);

    console.log(username);
    console.log(password);
    console.log(signIn_btn);

    await page.locator("//input[@id=\"email\"]").fill(username1);

    await page.locator(password).fill(password1);

    await page.locator(signIn_btn).click();



})

test('demo test2',async({page})=>
{

    await page.goto('http')
});
