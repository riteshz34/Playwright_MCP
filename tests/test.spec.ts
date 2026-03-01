import { test, expect } from '@playwright/test';

test("demo login ", async({page}) => {

await page.goto("https://www.saucedemo.com/");
await page.locator("//input[@placeholder='Username']").fill("standard_user");
let password = await page.locator("//div[@class='login_password']").textContent() ?? "p" ;
console.log(password)
 await page.locator("//input[@placeholder='Password']").fill(password);
 await page.locator("//input[@type='submit']").click();


})