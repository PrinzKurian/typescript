import {chromium} from "playwright";

const browser = await chromium.launch({headless: false});
const page = await browser.newPage();

await page.goto("https://www.saucedemo.com/");

await page.fill("#user-name", "standard_user");
await page.fill("#password", "secret_sauce");
await page.click("#login-button");

await page.waitForSelector(".inventory_list");

await page.screenshot({path: "screenshot.png"});

await browser.context().storageState({path: "storageState.json"});