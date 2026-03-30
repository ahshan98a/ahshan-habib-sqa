// import { test, expect } from '@playwright/test';

test('AddressBookpage', async ({ page }) => {
  //go to website
  await page.goto('https://ratul.staging.dokandev.com/');
  //login
  await page.getByRole('link', { name: 'Login' }).click();
  //click email box
  await page.getByRole('textbox', { name: 'Email' }).click();
  //input e mail
  await page.getByRole('textbox', { name: 'Email' }).fill('m.habib98m@gmail.com');
  //password
  await page.getByRole('textbox', { name: 'Password' }).click();
  //input password
  await page.getByRole('textbox', { name: 'Password' }).fill('asdf12345');
  //sign
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  
  await page.getByRole('button', { name: 'Hello Ahshan' }).click();
  //my account
  await page.getByRole('link', { name: 'My Account' }).click();
  //address
  await page.getByRole('link', { name: 'Addresses' }).click();
  //add new address
 await page.getByRole('button', { name: 'Add New Address' }).click();
 //first name
  await page.getByRole('textbox', { name: 'First Name *' }).click();
  //name
  await page.getByRole('textbox', { name: 'First Name *' }).fill('Ahshan');
  //last name
  await page.getByRole('textbox', { name: 'Last Name *' }).click();
  //last name
  await page.getByRole('textbox', { name: 'Last Name *' }).fill('Habib');
  //click
  await page.locator('.css-17wv8nz').click();
  //country
  await page.getByRole('option', { name: 'Bangladesh' }).click();
  
  await page.getByRole('checkbox', { name: 'Default shipping address (' }).check();
  await page.getByRole('button', { name: 'Save' }).click();
});