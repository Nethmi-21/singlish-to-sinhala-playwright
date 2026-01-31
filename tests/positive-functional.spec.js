const { test, expect } = require('@playwright/test');

// Improved helper function to get output
async function getOutput(page) {
  // Wait longer initially
  await page.waitForTimeout(4000);
  
  // Try multiple selectors
  try {
    // Method 1: Look for div with bg-slate-50
    let outputDiv = page.locator('div.bg-slate-50.whitespace-pre-wrap');
    let text = await outputDiv.textContent({ timeout: 5000 });
    if (text && text.trim()) {
      return text.trim();
    }
  } catch (e) {}
  
  try {
    // Method 2: Look for any div with Sinhala text
    let sinhalaDiv = page.locator('div').filter({ hasText: /[අ-ෆ]/ }).first();
    let text = await sinhalaDiv.textContent({ timeout: 5000 });
    if (text && text.trim() && /[අ-ෆ]/.test(text)) {
      // Extract only the Sinhala part
      return text.match(/[අ-ෆ\s]+/)[0].trim();
    }
  } catch (e) {}
  
  try {
    // Method 3: Look for the card containing Sinhala
    let cardDiv = page.locator('.card.p-4.flex.flex-col.flex-1').nth(1);
    let text = await cardDiv.textContent({ timeout: 5000 });
    if (text) {
      // Remove the "Sinhala" label and extract only Sinhala text
      return text.replace('Sinhala', '').trim();
    }
  } catch (e) {}
  
  // If all fail, return empty
  return '';
}

test.describe('Positive Functional Tests', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    await page.waitForLoadState('networkidle');
  });

  test('Pos_Fun_0001 - Convert simple present tense sentence', async ({ page }) => {
    const inputText = 'mama vaeda karanavaa';
    const expectedOutput = 'මම වැඩ කරනවා';
    
    const inputField = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    await inputField.fill(inputText);
    
    const actualOutput = await getOutput(page);
    await page.screenshot({ path: 'screenshots/pos_fun_0001.png', fullPage: true });
    
    console.log(`\nPos_Fun_0001: ${actualOutput === expectedOutput ? '✓ PASS' : '✗ FAIL'}`);
    console.log(`Input: ${inputText}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  test('Pos_Fun_0002 - Convert compound sentence with cause', async ({ page }) => {
    const inputText = 'mama rata yanna hitiyee viisaa aapu naethi nisaa dhaen yanne naee';
    const expectedOutput = 'මම රට යන්න හිටියේ වීසා ආපු නැති නිසා දැන් යන්නෙ නෑ';
    
    const inputField = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    await inputField.fill(inputText);
    
    const actualOutput = await getOutput(page);
    await page.screenshot({ path: 'screenshots/pos_fun_0002.png', fullPage: true });
    
    console.log(`\nPos_Fun_0002: ${actualOutput === expectedOutput ? '✓ PASS' : '✗ FAIL'}`);
    console.log(`Input: ${inputText}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  test('Pos_Fun_0003 - Convert complex sentence with condition', async ({ page }) => {
    const inputText = 'oyaa yanavaa nam maath yanavaa';
    const expectedOutput = 'ඔයා යනවා නම් මාත් යනවා';
    
    const inputField = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    await inputField.fill(inputText);
    
    const actualOutput = await getOutput(page);
    await page.screenshot({ path: 'screenshots/pos_fun_0003.png', fullPage: true });
    
    console.log(`\nPos_Fun_0003: ${actualOutput === expectedOutput ? '✓ PASS' : '✗ FAIL'}`);
    console.log(`Input: ${inputText}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  test('Pos_Fun_0004 - Convert interrogative question form', async ({ page }) => {
    const inputText = 'oyaa aavadha?';
    const expectedOutput = 'ඔයා ආවද?';
    
    const inputField = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    await inputField.fill(inputText);
    
    const actualOutput = await getOutput(page);
    await page.screenshot({ path: 'screenshots/pos_fun_0004.png', fullPage: true });
    
    console.log(`\nPos_Fun_0004: ${actualOutput === expectedOutput ? '✓ PASS' : '✗ FAIL'}`);
    console.log(`Input: ${inputText}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  test('Pos_Fun_0005 - Convert imperative command form', async ({ page }) => {
    const inputText = 'ooka dhenna';
    const expectedOutput = 'ඕක දෙන්න';
    
    const inputField = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    await inputField.fill(inputText);
    
    const actualOutput = await getOutput(page);
    await page.screenshot({ path: 'screenshots/pos_fun_0005.png', fullPage: true });
    
    console.log(`\nPos_Fun_0005: ${actualOutput === expectedOutput ? '✓ PASS' : '✗ FAIL'}`);
    console.log(`Input: ${inputText}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  test('Pos_Fun_0006 - Convert positive sentence form', async ({ page }) => {
    const inputText = 'oyaa eeka hariyata karalaa';
    const expectedOutput = 'ඔයා ඒක හරියට කරලා';
    
    const inputField = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    await inputField.fill(inputText);
    
    const actualOutput = await getOutput(page);
    await page.screenshot({ path: 'screenshots/pos_fun_0006.png', fullPage: true });
    
    console.log(`\nPos_Fun_0006: ${actualOutput === expectedOutput ? '✓ PASS' : '✗ FAIL'}`);
    console.log(`Input: ${inputText}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  test('Pos_Fun_0007 - Convert negative sentence form', async ({ page }) => {
    const inputText = 'oyaa eeka hariyata karalaa naee';
    const expectedOutput = 'ඔයා ඒක හරියට කරලා නෑ';
    
    const inputField = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    await inputField.fill(inputText);
    
    const actualOutput = await getOutput(page);
    await page.screenshot({ path: 'screenshots/pos_fun_0007.png', fullPage: true });
    
    console.log(`\nPos_Fun_0007: ${actualOutput === expectedOutput ? '✓ PASS' : '✗ FAIL'}`);
    console.log(`Input: ${inputText}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  test('Pos_Fun_0008 - Convert common greeting', async ({ page }) => {
    const inputText = 'budhusaraNayi!';
    const expectedOutput = 'බුදුසරණයි!';
    
    const inputField = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    await inputField.fill(inputText);
    
    const actualOutput = await getOutput(page);
    await page.screenshot({ path: 'screenshots/pos_fun_0008.png', fullPage: true });
    
    console.log(`\nPos_Fun_0008: ${actualOutput === expectedOutput ? '✓ PASS' : '✗ FAIL'}`);
    console.log(`Input: ${inputText}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  test('Pos_Fun_0009 - Convert polite request', async ({ page }) => {
    const inputText = 'karuNaakaralaa mata eeka kiyalaa dhenna puluvandha?';
    const expectedOutput = 'කරුණාකරලා මට ඒක කියලා දෙන්න පුලුවන්ද?';
    
    const inputField = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    await inputField.fill(inputText);
    
    const actualOutput = await getOutput(page);
    await page.screenshot({ path: 'screenshots/pos_fun_0009.png', fullPage: true });
    
    console.log(`\nPos_Fun_0009: ${actualOutput === expectedOutput ? '✓ PASS' : '✗ FAIL'}`);
    console.log(`Input: ${inputText}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  test('Pos_Fun_0010 - Convert informal phrase', async ({ page }) => {
    const inputText = 'ahakata palayan';
    const expectedOutput = 'අහකට පලයන්';
    
    const inputField = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    await inputField.fill(inputText);
    
    const actualOutput = await getOutput(page);
    await page.screenshot({ path: 'screenshots/pos_fun_0010.png', fullPage: true });
    
    console.log(`\nPos_Fun_0010: ${actualOutput === expectedOutput ? '✓ PASS' : '✗ FAIL'}`);
    console.log(`Input: ${inputText}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  test('Pos_Fun_0011 - Convert day-to-day expression', async ({ page }) => {
    const inputText = 'mata badagini';
    const expectedOutput = 'මට බඩගිනි';
    
    const inputField = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    await inputField.fill(inputText);
    
    const actualOutput = await getOutput(page);
    await page.screenshot({ path: 'screenshots/pos_fun_0011.png', fullPage: true });
    
    console.log(`\nPos_Fun_0011: ${actualOutput === expectedOutput ? '✓ PASS' : '✗ FAIL'}`);
    console.log(`Input: ${inputText}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  test('Pos_Fun_0012 - Convert multi-word expression', async ({ page }) => {
    const inputText = 'vathura bonna';
    const expectedOutput = 'වතුර බොන්න';
    
    const inputField = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    await inputField.fill(inputText);
    
    const actualOutput = await getOutput(page);
    await page.screenshot({ path: 'screenshots/pos_fun_0012.png', fullPage: true });
    
    console.log(`\nPos_Fun_0012: ${actualOutput === expectedOutput ? '✓ PASS' : '✗ FAIL'}`);
    console.log(`Input: ${inputText}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  test('Pos_Fun_0013 - Convert repeated word emphasis', async ({ page }) => {
    const inputText = 'anee anee';
    const expectedOutput = 'අනේ අනේ';
    
    const inputField = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    await inputField.fill(inputText);
    
    const actualOutput = await getOutput(page);
    await page.screenshot({ path: 'screenshots/pos_fun_0013.png', fullPage: true });
    
    console.log(`\nPos_Fun_0013: ${actualOutput === expectedOutput ? '✓ PASS' : '✗ FAIL'}`);
    console.log(`Input: ${inputText}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  test('Pos_Fun_0014 - Convert past tense sentence', async ({ page }) => {
    const inputText = 'mama iiyee ee vaedee ivara kalaa';
    const expectedOutput = 'මම ඊයේ ඒ වැඩේ ඉවර කලා';
    
    const inputField = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    await inputField.fill(inputText);
    
    const actualOutput = await getOutput(page);
    await page.screenshot({ path: 'screenshots/pos_fun_0014.png', fullPage: true });
    
    console.log(`\nPos_Fun_0014: ${actualOutput === expectedOutput ? '✓ PASS' : '✗ FAIL'}`);
    console.log(`Input: ${inputText}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  test('Pos_Fun_0015 - Convert future tense sentence', async ({ page }) => {
    const inputText = 'api heta sunilva balanna yanavaa';
    const expectedOutput = 'අපි හෙට සුනිල්ව බලන්න යනවා';
    
    const inputField = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    await inputField.fill(inputText);
    
    const actualOutput = await getOutput(page);
    await page.screenshot({ path: 'screenshots/pos_fun_0015.png', fullPage: true });
    
    console.log(`\nPos_Fun_0015: ${actualOutput === expectedOutput ? '✓ PASS' : '✗ FAIL'}`);
    console.log(`Input: ${inputText}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  test('Pos_Fun_0016 - Convert negation pattern', async ({ page }) => {
    const inputText = 'mata natanna baee';
    const expectedOutput = 'මට නටන්න බෑ';
    
    const inputField = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    await inputField.fill(inputText);
    
    const actualOutput = await getOutput(page);
    await page.screenshot({ path: 'screenshots/pos_fun_0016.png', fullPage: true });
    
    console.log(`\nPos_Fun_0016: ${actualOutput === expectedOutput ? '✓ PASS' : '✗ FAIL'}`);
    console.log(`Input: ${inputText}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  test('Pos_Fun_0017 - Convert plural pronoun form', async ({ page }) => {
    const inputText = 'api hithalaa kiyamuu';
    const expectedOutput = 'අපි හිතලා කියමූ';
    
    const inputField = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    await inputField.fill(inputText);
    
    const actualOutput = await getOutput(page);
    await page.screenshot({ path: 'screenshots/pos_fun_0017.png', fullPage: true });
    
    console.log(`\nPos_Fun_0017: ${actualOutput === expectedOutput ? '✓ PASS' : '✗ FAIL'}`);
    console.log(`Input: ${inputText}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  test('Pos_Fun_0018 - Convert varying politeness request', async ({ page }) => {
    const inputText = 'puluvan nam mata eeka karala dhenavadha?';
    const expectedOutput = 'පුලුවන් නම් මට ඒක කරල දෙනවද?';
    
    const inputField = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    await inputField.fill(inputText);
    
    const actualOutput = await getOutput(page);
    await page.screenshot({ path: 'screenshots/pos_fun_0018.png', fullPage: true });
    
    console.log(`\nPos_Fun_0018: ${actualOutput === expectedOutput ? '✓ PASS' : '✗ FAIL'}`);
    console.log(`Input: ${inputText}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  test('Pos_Fun_0019 - Convert mixed content with English brand', async ({ page }) => {
    const inputText = 'mama you tube account ekak haedhuvaa';
    const expectedOutput = 'මම you tube account එකක් හැදුවා';
    
    const inputField = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    await inputField.fill(inputText);
    
    const actualOutput = await getOutput(page);
    await page.screenshot({ path: 'screenshots/pos_fun_0019.png', fullPage: true });
    
    console.log(`\nPos_Fun_0019: ${actualOutput === expectedOutput ? '✓ PASS' : '✗ FAIL'}`);
    console.log(`Input: ${inputText}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  test('Pos_Fun_0020 - Convert sentence with place names', async ({ page }) => {
    const inputText = 'ammaa heta Kandy yanavaa';
    const expectedOutput = 'අම්මා හෙට Kandy යනවා';
    
    const inputField = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    await inputField.fill(inputText);
    
    const actualOutput = await getOutput(page);
    await page.screenshot({ path: 'screenshots/pos_fun_0020.png', fullPage: true });
    
    console.log(`\nPos_Fun_0020: ${actualOutput === expectedOutput ? '✓ PASS' : '✗ FAIL'}`);
    console.log(`Input: ${inputText}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  test('Pos_Fun_0021 - Convert with English abbreviation', async ({ page }) => {
    const inputText = 'QR code eka scan karanna';
    const expectedOutput = 'QR code එක scan කරන්න';
    
    const inputField = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    await inputField.fill(inputText);
    
    const actualOutput = await getOutput(page);
    await page.screenshot({ path: 'screenshots/pos_fun_0021.png', fullPage: true });
    
    console.log(`\nPos_Fun_0021: ${actualOutput === expectedOutput ? '✓ PASS' : '✗ FAIL'}`);
    console.log(`Input: ${inputText}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  test('Pos_Fun_0022 - Convert with punctuation marks', async ({ page }) => {
    const inputText = 'oyaa enna epaa (boruvata kivve)';
    const expectedOutput = 'ඔයා එන්න එපා (බොරුවට කිව්වෙ)';
    
    const inputField = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    await inputField.fill(inputText);
    
    const actualOutput = await getOutput(page);
    await page.screenshot({ path: 'screenshots/pos_fun_0022.png', fullPage: true });
    
    console.log(`\nPos_Fun_0022: ${actualOutput === expectedOutput ? '✓ PASS' : '✗ FAIL'}`);
    console.log(`Input: ${inputText}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  test('Pos_Fun_0023 - Convert with currency format', async ({ page }) => {
    const inputText = 'Rs. 5000 dhenna';
    const expectedOutput = 'Rs. 5000 දෙන්න';
    
    const inputField = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    await inputField.fill(inputText);
    
    const actualOutput = await getOutput(page);
    await page.screenshot({ path: 'screenshots/pos_fun_0023.png', fullPage: true });
    
    console.log(`\nPos_Fun_0023: ${actualOutput === expectedOutput ? '✓ PASS' : '✗ FAIL'}`);
    console.log(`Input: ${inputText}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  test('Pos_Fun_0024 - Convert colloquial slang expression', async ({ page }) => {
    const inputText = 'ela machan! supiri!!';
    const expectedOutput = 'එල මචන්! සුපිරි!!';
    
    const inputField = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
    await inputField.fill(inputText);
    
    const actualOutput = await getOutput(page);
    await page.screenshot({ path: 'screenshots/pos_fun_0024.png', fullPage: true });
    
    console.log(`\nPos_Fun_0024: ${actualOutput === expectedOutput ? '✓ PASS' : '✗ FAIL'}`);
    console.log(`Input: ${inputText}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });
});
