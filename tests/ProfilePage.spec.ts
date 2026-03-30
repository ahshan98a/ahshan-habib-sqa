// import { test, expect } from '@playwright/test';

// test('ProfilePage', async ({ page }) => {
//   await page.goto('https://ratul.staging.dokandev.com/');

//   //Login Page
//   await page.getByRole('link', { name: 'Login' }).click();
//   //mail address
//   await page.getByRole('textbox', { name: 'Email' }).fill('m.habib98m@gmail.com');
//   //password
//   await page.getByRole('textbox', { name: 'Password' }).fill('asdf12345');
//   //sign in
//   await page.getByRole('button', { name: 'Sign in', exact: true }).click();

// //submit button
//   await page.getByRole('button', { name: 'Hello Ahshan' }).click();
//   //go to my account
//   await page.getByRole('link', { name: 'My Account' }).click();
//   //click 
//   await page.getByRole('link', { name: 'Edit' }).click();

//   //input phone number
//   await page.getByRole('textbox', { name: 'Mobile' }).fill('01841867159');
// //gender
//   await page.getByRole('button', { name: 'Male', exact: true }).click();
//   //save
//   await page.getByRole('button', { name: 'Save Changes' }).click();
// });