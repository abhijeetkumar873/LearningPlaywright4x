import {chromium} from 'playwright';
import dotenv from 'dotenv';

dotenv.config();

function requireEnv(variableName: string): string {
    const value = process.env[variableName];
    if (!value) {
        throw new Error(`Environment variable '${variableName}' is not set`);
    }
    return value;
}
const VWO_USER = requireEnv('VWO_USER');
const VWO_PASS = requireEnv('VWO_PASS');

// 2nd Method to get the env variable
// const VWO_USER = process.env.VWO_USER || '';
// const VWO_PASS = process.env.VWO_PASS || '';

async function saveSessionStorage() {
    const browser = await chromium.launch({ headless: false });
    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://app.wingify.com/#/login');
        await page.getByRole('textbox', { name: 'Email address' }).fill(VWO_USER);
        await page.getByRole('textbox', { name: 'Password' }).fill(VWO_PASS);
        await page.getByRole('button', { name: 'Sign in', exact: true }).click();

        await page.waitForTimeout(15000);

        await context.storageState({ path: './sessionStorage.json' });
        console.log('Session storage saved to sessionStorage.json');
    } finally {
        await browser.close();
    }
}
saveSessionStorage().catch((error) => {
    console.error('Error saving session storage:', error);
    process.exitCode = 1;
});