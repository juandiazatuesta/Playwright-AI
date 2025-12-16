import { test, expect } from '@playwright/test';

test('Book a call on Atomic Growth landing page', async ({ page }) => {
  // Navigate to the Atomic Growth landing page
  await page.goto('https://www.atomic-growth.com/');

  // Click on the "book a call" button from the header menu
  await page.click('text=Book a Call');

  // Click on the "book a free consultation" button
  await page.click('text=Book a Free Consultation');

  // Fill all the required fields on the "Ready to Grow Smarter?" form
  await page.fill('input[name="name"]', 'John Doe'); // Replace with the actual selector for the name field
  await page.fill('input[name="email"]', 'johndoe@example.com'); // Replace with the actual selector for the email field
  await page.fill('input[name="phone"]', '1234567890'); // Replace with the actual selector for the phone field
  await page.fill('textarea[name="message"]', 'I am interested in your services.'); // Replace with the actual selector for the message field

  // Click on the "send message" button
  await page.click('text=Send Message');

  // Verify the success message
  const successMessage = await page.locator('text=The form has been successfully submitted!');
  await expect(successMessage).toBeVisible();
});