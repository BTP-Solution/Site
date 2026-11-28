import { test, expect } from '@playwright/test';
import originalUrls from './existing-urls.json';

test('all 58 original public URLs keep their status, canonical and language alternatives', async ({ request }) => {
    test.setTimeout(120000);
    const sitemap = await request.get('/sitemap.xml');
    expect(sitemap.status()).toBe(200);
    const xml = await sitemap.text();
    const listed = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => new URL(match[1]).pathname);
    expect(listed.sort()).toEqual([...originalUrls].sort());
    for (const path of originalUrls) {
        const response = await request.get(path);
        expect(response.status(), path).toBe(200);
        const html = await response.text();
        expect(html, path).toContain(`rel="canonical" href="https://btpsolution.com${path}"`);
        expect(html, path).toMatch(/hreflang="tr"/i);
        expect(html, path).toMatch(/hreflang="en"/i);
        expect(html, path).not.toMatch(/name="robots" content="[^"]*noindex/i);
    }
});

for (const lang of ['tr', 'en']) {
    test(`${lang}: M·AI preserves the product URL, invoice focus and enquiry context`, async ({ page }) => {
        await page.goto(`/${lang}`);
        await expect(page.locator('main')).not.toContainText(/müşteri sisteminde canlı|temsili gösterim|not yet live|illustrative diagram/i);
        await expect(page.locator('main h1')).toHaveText(lang === 'tr'
            ? 'SAP projelerinizi iş süreçlerinize göre hayata geçiriyoruz.'
            : 'We build SAP solutions around the way you work.');
        const productLinks = page.locator('header, footer').locator(`a[href="/${lang}/products/apd"]`);
        await expect(productLinks).toHaveCount(3);
        for (const link of await productLinks.all()) await expect(link).toHaveText(/M·AI/);
        const apd = page.locator('main').getByRole('link', { name: lang === 'tr' ? 'M·AI’ı inceleyin' : 'Explore M·AI', exact: true });
        await apd.click();
        await expect(page).toHaveURL(new RegExp(`/${lang}/products/apd$`));
        await expect(page.locator('header').getByRole('link', { name: 'M·AI', exact: true })).toBeVisible();
        await expect(page.locator('footer').getByRole('link', { name: /^M·AI ·/ })).toBeVisible();
        await expect(page.locator('body')).not.toContainText(/\bAIA\b/);
        await expect(page.locator('main')).toContainText(lang === 'tr' ? 'Gelen faturadan SAP kaydına.' : 'From incoming invoice to SAP posting.');
        await expect(page.locator('main')).not.toContainText(/müşteri sisteminde canlı|temsili gösterim|Kontrolleri kurgulamak|not yet live|illustrative diagram|Design the controls/i);
        await expect(page.locator('main')).not.toContainText(/ISO 27001|SOC 2|99.9|Sıfır Hatayla|Zero Errors/);
        await expect(page).toHaveTitle(/^M·AI \|/);
        const logo = page.getByRole('img', { name: 'M·AI', exact: true });
        await expect(logo).toBeVisible();
        await expect.poll(() => logo.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
        await page.locator('main a[href="#apd-features"]').click();
        await expect(page).toHaveURL(/#apd-features$/);
        await expect(page.locator('#apd-features ol > li')).toHaveCount(3);
        await expect(page.locator('#apd-features figure')).toContainText(lang === 'tr' ? 'örnek veri' : 'sample data');
        await page.getByRole('link', { name: lang === 'tr' ? 'M·AI hakkında görüşelim' : 'Talk to us about M·AI', exact: true }).click();
        await expect(page.locator('#contact-form')).toBeInViewport();
        await expect(page.locator('input[name="topic"]')).toHaveValue('apd');
        await expect(page.locator('textarea[name="message"]')).toHaveValue(/M·AI/);
    });
    test(`${lang}: header keeps all 24 service links and does not overflow`, async ({ page }) => {
        await page.setViewportSize({ width: 1100, height: 800 });
        await page.goto(`/${lang}`);
        await page.getByRole('button', { name: lang === 'tr' ? 'SAP Hizmetleri' : 'SAP Services', exact: true }).click();
        await expect(page.locator('#desktop-services a')).toHaveCount(25);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    });
    for (const width of [390, 768, 1440]) {
        test(`${lang}: home and APD fit at ${width}px`, async ({ page }, testInfo) => {
            await page.setViewportSize({ width, height: 900 });
            await page.context().addCookies([{ name: 'btp-cookie-consent', value: 'rejected', domain: '127.0.0.1', path: '/' }]);
            for (const path of ['', '/products/apd']) {
                await page.goto(`/${lang}${path}`);
                await expect(page.locator('h1')).toHaveCount(1);
                expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
                if (lang === 'tr' && width !== 768) await page.screenshot({ path: testInfo.outputPath(path ? 'apd.png' : 'home.png'), fullPage: true });
            }
        });
    }
}

test('the Turkish workflow deep link clears the sticky header on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/tr/products/apd#apd-features');
    const heading = page.getByRole('heading', { name: 'Fatura gelir. Son karar sizde.' });
    await expect(heading).toBeInViewport();
    await expect.poll(async () => {
        const [top, header] = await Promise.all([heading.boundingBox(), page.locator('header').boundingBox()]);
        return Boolean(top && header && top.y >= header.y + header.height);
    }).toBe(true);
});
