const { test, expect } = require('@playwright/test');

test.describe('Negative Functional Tests', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', { timeout: 60000 });
    await page.waitForTimeout(2000);
  });

  async function testTranslation(page, testId, inputText, expectedOutput, shouldFail = true) {
    // Clear and fill input
    const inputField = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    await inputField.clear();
    await inputField.fill(inputText);
    
    // Wait for output
    await page.waitForTimeout(5000);
    
    // Get output
    let actualOutput = '';
    try {
      const outputDiv = page.locator('div.bg-slate-50').first();
      actualOutput = await outputDiv.textContent({ timeout: 10000 });
      actualOutput = actualOutput.trim();
    } catch (e) {
      actualOutput = '';
    }
    
    // Screenshot
    await page.screenshot({ path: `screenshots/${testId}.png`, fullPage: true });
    
    // Log
    const matches = actualOutput === expectedOutput;
    const status = shouldFail ? (matches ? '✗ UNEXPECTED PASS' : '✓ EXPECTED FAIL') : (matches ? '✓ PASS' : '✗ FAIL');
    
    console.log(`\n${testId}: ${status}`);
    console.log(`Input: ${inputText}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    console.log(`Should Fail: ${shouldFail}, Matches: ${matches}`);
    
    return { actualOutput, expected: expectedOutput, matches, shouldFail };
  }

  test('Neg_Fun_0001 - Joined words without spaces fail conversion', async ({ page }) => {
    const inputText = 'mamagedharayanavaa';
    const expectedOutput = 'මම ගෙදර යනවා';
    
    const result = await testTranslation(page, 'neg_fun_0001', inputText, expectedOutput, true);
    
    // For negative tests, we expect it NOT to match
    expect(result.actualOutput).not.toBe(expectedOutput);
  });

  test('Neg_Fun_0002 - Very long input (Note: This might actually pass)', async ({ page }) => {
    const inputText = 'aDhika varShaa heethuven dhivayina puraa pradheesha kihipayak jalayen yata vii aetha. ee heethuven janathaavata gaman biman  adu vii athi bava balaaDhaariyoo sadhahan kaLeeya. avadhaana pradheesha vala inna janathaava aarakShiitha lesa kriyaa karanna lesa ovun illaa aetha.';
    const expectedOutput = 'අධික වර්ෂා හේතුවෙන් දිවයින පුරා ප්‍රදේශ කිහිපයක් ජලයෙන් යට වී ඇත. ඒ හේතුවෙන් ජනතාවට ගමන් බිමන්  අඩු වී අති බව බලාධාරියෝ සදහන් කළේය. අවදාන ප්‍රදේශ වල ඉන්න ජනතාව ආරක්ෂීත ලෙස ක්‍රියා කරන්න ලෙස ඔවුන් ඉල්ලා ඇත.';
    
    const result = await testTranslation(page, 'neg_fun_0002', inputText, expectedOutput, false);
    
    // This might actually pass - it's testing robustness
    console.log('Note: This test checks if long input is handled correctly');
  });

  test('Neg_Fun_0003 - Multiple consecutive spaces cause formatting issues', async ({ page }) => {
    const inputText = 'mama     gedhara     yanavaa';
    const expectedOutput = 'මම ගෙදර යනවා';
    
    const result = await testTranslation(page, 'neg_fun_0003', inputText, expectedOutput, true);
    
    // Check if extra spaces are in output (which is incorrect)
    if (result.actualOutput.includes('     ')) {
      console.log('✓ Confirmed: Multiple spaces preserved (formatting issue detected)');
    }
    
    // Either doesn't match expected OR contains extra spaces
    expect(result.actualOutput === expectedOutput || result.actualOutput.includes('     ')).toBeTruthy();
  });

  test('Neg_Fun_0004 - Line breaks disrupt sentence conversion', async ({ page }) => {
    const inputText = 'mama gedhara yanavaa.\noyaa enavadha maath ekka yanna?';
    const expectedOutput = 'මම ගෙදර යනවා.\nඔයා එනවද මාත් එක්ක යන්න?';
    
    const result = await testTranslation(page, 'neg_fun_0004', inputText, expectedOutput, true);
    
    // Expect failure due to line break handling
    console.log('Testing line break handling...');
  });

  test('Neg_Fun_0005 - Mixed heavy slang fails accurate conversion', async ({ page }) => {
    const inputText = 'thnx oyaage help ekata';
    const expectedOutput = 'thnx ඔයාගේ help එකට';
    
    const result = await testTranslation(page, 'neg_fun_0005', inputText, expectedOutput, true);
    
    // Check if 'thnx' is incorrectly converted
    if (result.actualOutput.includes('ත්නx') || result.actualOutput.includes('තන්x')) {
      console.log('✓ Confirmed: Slang incorrectly converted');
    }
  });

  test('Neg_Fun_0006 - Special characters cause conversion errors', async ({ page }) => {
    const inputText = 'mama @#$% gedhara yanavaa';
    const expectedOutput = 'මම ගෙදර යනවා';
    
    const result = await testTranslation(page, 'neg_fun_0006', inputText, expectedOutput, true);
    
    // Check if special characters remain
    if (result.actualOutput.includes('@') || result.actualOutput.includes('#')) {
      console.log('✓ Confirmed: Special characters not filtered');
    }
  });

  test('Neg_Fun_0007 - Numbers without context produce unexpected results', async ({ page }) => {
    const inputText = '12345 67890';
    const expectedOutput = '12345 67890';
    
    const result = await testTranslation(page, 'neg_fun_0007', inputText, expectedOutput, true);
    
    console.log('Testing pure number handling...');
  });

  test('Neg_Fun_0008 - Misspelled Singlish words fail conversion', async ({ page }) => {
    const inputText = 'mama gedhra ynawa';
    const expectedOutput = 'මම ගෙදර යනවා';
    
    const result = await testTranslation(page, 'neg_fun_0008', inputText, expectedOutput, true);
    
    // Check if misspelled 'ynawa' remains
    if (result.actualOutput.includes('ynawa') || !result.actualOutput.includes('යනවා')) {
      console.log('✓ Confirmed: Misspelled word not converted');
    }
    
    expect(result.actualOutput).not.toBe(expectedOutput);
  });

  test('Neg_Fun_0009 - All caps input affects conversion accuracy', async ({ page }) => {
    const inputText = 'MAMA GEDHARA YANAVAA';
    const expectedOutput = 'මම ගෙදර යනවා';
    
    const result = await testTranslation(page, 'neg_fun_0009', inputText, expectedOutput, true);
    
    // Check if all caps are preserved (incorrect behavior)
    if (result.actualOutput.includes('MAMA') || result.actualOutput === '') {
      console.log('✓ Confirmed: All caps not handled correctly');
    }
    
    expect(result.actualOutput).not.toBe(expectedOutput);
  });

  test('Neg_Fun_0010 - Empty input after text deletion', async ({ page }) => {
    const inputField = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    
    // First type something
    await inputField.fill('mama gedhara yanavaa');
    await page.waitForTimeout(2000);
    
    // Then clear it
    await inputField.clear();
    await page.waitForTimeout(2000);
    
    // Get output
    let actualOutput = '';
    try {
      const outputDiv = page.locator('div.bg-slate-50').first();
      actualOutput = await outputDiv.textContent({ timeout: 5000 });
      actualOutput = actualOutput.trim();
    } catch (e) {
      actualOutput = '';
    }
    
    await page.screenshot({ path: 'screenshots/neg_fun_0010.png', fullPage: true });
    
    console.log(`\nNeg_Fun_0010: Empty input handling`);
    console.log(`Output after clear: "${actualOutput}"`);
    console.log(`Expected: Empty or cleared`);
    
    // Output should be empty or cleared
    expect(actualOutput).toBe('');
  });
});
