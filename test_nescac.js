const playwright = require('playwright');

(async () => {
  const browser = await playwright.chromium.launch({ headless: false });
  const page = await browser.newPage();
  page.setViewportSize({ width: 1400, height: 900 });
  
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  
  console.log('✓ App loaded');
  
  // Select school
  await page.click('button:has-text("Amherst")');
  console.log('✓ Selected Amherst');
  
  // Set username
  await page.click('button:has-text("Complete Profile")');
  await page.fill('input[placeholder="Choose your handle..."]', 'TestUser');
  await page.click('button:has-text("Save")');
  console.log('✓ Username set');
  
  await page.waitForTimeout(1000);
  
  // Check initial bucks
  const balanceText = await page.locator('p:has-text("Your NESCAC Bucks")').locator('xpath=../p[2]').textContent();
  console.log(`📊 Initial balance: ${balanceText}`);
  
  // Try adding a comment (should give +5 bucks)
  const commentInput = await page.locator('input[placeholder="Say something..."]').first();
  if (await commentInput.isVisible()) {
    await commentInput.fill('Great game! This is a test comment for earning bucks.');
    console.log('✓ Typed comment');
  }
  
  // Take screenshot showing the app state
  await page.screenshot({ path: '/tmp/nescac_app.png' });
  console.log('✓ Screenshot saved to /tmp/nescac_app.png');
  
  await browser.close();
})();
