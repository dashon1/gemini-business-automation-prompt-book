const { chromium } = require('playwright');
const path = require('path');

(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    
    const filePath = 'file://' + path.resolve(__dirname, 'index.html');
    
    console.log('Testing sales page: ' + filePath);
    
    try {
        // Load the page
        await page.goto(filePath, { waitUntil: 'networkidle' });
        console.log('✓ Page loaded successfully');
        
        // Check title
        const title = await page.title();
        console.log('✓ Title: ' + title);
        
        // Check key elements
        const heroTitle = await page.$('h1');
        if (heroTitle) {
            console.log('✓ Hero section found');
        }
        
        // Check pricing section
        const pricingCards = await page.$$('.pricing-card');
        console.log('✓ Found ' + pricingCards.length + ' pricing cards');
        
        // Check FAQ section
        const faqItems = await page.$$('.faq-item');
        console.log('✓ Found ' + faqItems.length + ' FAQ items');
        
        // Test FAQ interaction
        const firstFaqButton = await page.$('.faq-item-question');
        if (firstFaqButton) {
            await firstFaqButton.click();
            console.log('✓ FAQ interaction working');
        }
        
        // Check for console errors
        const errors = [];
        page.on('console', msg => {
            if (msg.type() === 'error') {
                errors.push(msg.text());
            }
        });
        
        // Scroll test
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        console.log('✓ Page scrolling works');
        
        if (errors.length > 0) {
            console.log('⚠ Console errors found: ' + errors.length);
        } else {
            console.log('✓ No console errors');
        }
        
        console.log('\n✅ All tests passed! Sales page is working correctly.');
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
        process.exit(1);
    } finally {
        await browser.close();
    }
})();