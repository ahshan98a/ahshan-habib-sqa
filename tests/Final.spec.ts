import { test, expect } from '@playwright/test';

test('RegisterPage', async ({ page }) => {
  await page.goto('https://ratul.staging.dokandev.com/');


 // Homepage load
  await page.getByRole('link', { name: 'Signup' }).click();

  // First Name 
  await page.getByRole('textbox', { name: 'First Name' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill('Ahshan');

  // Last Name 
  await page.getByRole('textbox', { name: 'Last Name' }).click();
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Habib');

  //Email Name 
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' })
    .fill(`ahshan${Date.now()}@test.com`);

    //Password 
  await page.getByRole('textbox', { name: 'Password', exact: true }).click();
  await page.getByRole('textbox', { name: 'Password', exact: true })
    .fill('asdf12345');

    //Confirm Password
  await page.getByRole('textbox', { name: 'Confirm Password' }).click();
  await page.getByRole('textbox', { name: 'Confirm Password' })
    .fill('asdf12345');
  //Click
  await page.getByRole('button', { name: 'Create Account' }).click();

  // Assertion
  await expect(
    page.getByText(/dashboard|my account|welcome/i)
  ).toBeVisible();
});

test('ProfilePage', async ({ page }) => {
  await page.goto('https://ratul.staging.dokandev.com/');

  //Login page
  await page.getByRole('link', { name: 'Login' }).click();
  //Input name
  await page.getByRole('textbox', { name: 'Email' }).fill('m.habib98m@gmail.com');
  //Input Password
  await page.getByRole('textbox', { name: 'Password' }).fill('asdf12345');

  //Submit Button
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();

  });

  test('ProfilePage', async ({ page }) => {
  await page.goto('https://ratul.staging.dokandev.com/');

  //Login Page
  await page.getByRole('link', { name: 'Login' }).click();
  //mail address
  await page.getByRole('textbox', { name: 'Email' }).fill('m.habib98m@gmail.com');
  //password
  await page.getByRole('textbox', { name: 'Password' }).fill('asdf12345');
  //sign in
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();

//submit button
  await page.getByRole('button', { name: 'Hello Ahshan' }).click();
  //go to my account
  await page.getByRole('link', { name: 'My Account' }).click();
  //click 
  await page.getByRole('link', { name: 'Edit' }).click();

  //input phone number
  await page.getByRole('textbox', { name: 'Mobile' }).fill('01841867159');
//gender
  await page.getByRole('button', { name: 'Male', exact: true }).click();
  //save
  await page.getByRole('button', { name: 'Save Changes' }).click();
});

test('ProfilePage', async ({ page }) => {
  await page.goto('https://ratul.staging.dokandev.com/');

  //Login Page
  await page.getByRole('link', { name: 'Login' }).click();
  //mail address
  await page.getByRole('textbox', { name: 'Email' }).fill('m.habib98m@gmail.com');
  //password
  await page.getByRole('textbox', { name: 'Password' }).fill('asdf12345');
  //sign in
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();

//submit button
  await page.getByRole('button', { name: 'Hello Ahshan' }).click();
  //go to my account
  await page.getByRole('link', { name: 'My Account' }).click();
  //click 
  await page.getByRole('link', { name: 'Edit' }).click();

  //input phone number
  await page.getByRole('textbox', { name: 'Mobile' }).fill('01841867159');
//gender
  await page.getByRole('button', { name: 'Male', exact: true }).click();
  //save
  await page.getByRole('button', { name: 'Save Changes' }).click();
});