const { test, expect } = require('@playwright/test');

test.describe('UI Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', { timeout: 60000 });
    await page.waitForTimeout(2000);
  });

  test('Pos_UI_0001 - Clear Text button functionality', async ({ page }) => {
    console.log('\n=== Pos_UI_0001: Clear Text Button Functionality ===');

    // Locators
    const inputField = page.getByRole('textbox', {
      name: 'Input Your Singlish Text Here.'
    });

    const outputDiv = page.locator('div.bg-slate-50').first();

    // Strict-mode safe Clear button locator
    const clearButton = page.getByLabel('Clear');

    // Step 1: Enter simple sentence (≤ 30 chars)
    const testText = 'man gedhara yanavaa';
    await inputField.fill(testText);
    await page.waitForTimeout(2000);

    const outputBeforeClear = await outputDiv.textContent();
    console.log(`Output before clear: "${outputBeforeClear?.trim()}"`);

    // Step 2: Click Clear Text button
    await clearButton.click();
    await page.waitForTimeout(1000);

    // Step 3: Validate text area is completely cleared
    const inputValueAfterClear = await inputField.inputValue();
    console.log(`Input after clear: "${inputValueAfterClear}"`);
    expect(inputValueAfterClear).toBe('');

    // Step 4: Validate user can enter new input after clearing
    await inputField.fill('new text');
    const newInputValue = await inputField.inputValue();
    console.log(`Input after typing again: "${newInputValue}"`);
    expect(newInputValue).toBe('new text');

    // Screenshot evidence
    await page.screenshot({
      path: 'screenshots/pos_ui_0001_clear_text.png',
      fullPage: true
    });

    console.log('\n✓ Pos_UI_0001 passed – Clear Text button works correctly');
  });

});
