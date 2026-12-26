const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
puppeteer.use(StealthPlugin());

class StakeBrowser {
    constructor() {
        this.browser = null;
        this.page = null;
        this.cdpUrl = 'http://localhost:9222';
        this.bravePath = 'C:\\Users\\saini\\AppData\\Local\\BraveSoftware\\Brave-Browser\\Application\\brave.exe';
        this.targetUrl = process.env.STAKE_GRAPHQL_URL || 'https://stake.pet/_api/graphql';
    }

    async init() {
        try {
            // Try to connect to existing browser (Brave/Chrome with --remote-debugging-port=9222)
            this.browser = await puppeteer.connect({
                browserURL: this.cdpUrl,
                defaultViewport: null,
                timeout: 5000
            });
            console.log('✓ Connected to existing browser via CDP');
        } catch (e) {
            console.log('! Could not connect to port 9222. Launching Brave...');
            try {
                this.browser = await puppeteer.launch({
                    executablePath: this.bravePath,
                    headless: "new",
                    args: ['--no-sandbox', '--disable-setuid-sandbox']
                });
            } catch (err) {
                console.log('! Failed to launch Brave. Falling back to default puppeteer...');
                this.browser = await puppeteer.launch({
                    headless: "new",
                    args: ['--no-sandbox', '--disable-setuid-sandbox']
                });
            }
        }

        const pages = await this.browser.pages();
        this.page = pages.find(p => p.url().includes('stake')) || await this.browser.newPage();
        
        if (!this.page.url().includes('stake')) {
            console.log('Navigating to Stake.pet...');
            await this.page.goto('https://stake.pet/sports/cricket', { waitUntil: 'networkidle2', timeout: 60000 });
        }
    }

    async gql(query, variables = {}) {
        if (!this.page) await this.init();

        const token = process.env.STAKE_API_KEY;
        const url = this.targetUrl;

        const result = await this.page.evaluate(async (url, token, query, variables) => {
            try {
                const response = await fetch(url, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'x-access-token': token,
                        'x-language': 'en'
                    },
                    body: JSON.stringify({ query, variables })
                });
                const data = await response.json();
                return { status: response.status, data };
            } catch (e) {
                return { error: e.message };
            }
        }, url, token, query, variables);

        if (result.error) {
            throw new Error(`Browser GQL Error: ${result.error}`);
        }

        if (result.data.errors) {
            const msgs = result.data.errors.map(e => e.message).join(' | ');
            throw new Error(`GraphQL Errors: ${msgs}`);
        }

        return result.data.data;
    }

    async close() {
        if (this.browser) await this.browser.close();
    }
}

module.exports = StakeBrowser;
