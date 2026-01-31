const { test } = require('@playwright/test');

test('Verify input and output fields', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  // Input field
  const inputField = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
  await inputField.fill('mama gedhara yanavaa');
  
  // Wait for conversion
  await page.waitForTimeout(3000);
  
  // Try to find all textboxes
  const allTextboxes = await page.getByRole('textbox').all();
  console.log(`Found ${allTextboxes.length} textboxes`);
  
  // Check each textbox
  for (let i = 0; i < allTextboxes.length; i++) {
    const value = await allTextboxes[i].inputValue();
    const name = await allTextboxes[i].getAttribute('name');
    const placeholder = await allTextboxes[i].getAttribute('placeholder');
    
    console.log(`\nTextbox ${i}:`);
    console.log(`  Value: ${value}`);
    console.log(`  Name: ${name}`);
    console.log(`  Placeholder: ${placeholder}`);
  }
  
  // Take screenshot
  await page.screenshot({ path: 'verify-selectors.png', fullPage: true });
  
  console.log('\nCheck verify-selectors.png to see the page state');
});
