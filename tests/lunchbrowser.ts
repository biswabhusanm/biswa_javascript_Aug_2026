// @ts-check
import {expect, test} from '@playwright/test';

test("validate playwright url",async ({page})=>{
    await page.goto("https://webdriveruniversity.com/");
    await page.locator("#contact-us").click();
    expect(page).toHaveTitle("contactus.html");

    await page.waitForTimeout(5000);
})