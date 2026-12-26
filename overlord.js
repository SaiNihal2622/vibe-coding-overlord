const https = require('https');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const StakeClient = require('./trading/stake');

const API_KEY = process.env.NVIDIA_API_KEY || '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';
const MODEL = 'meta/llama-3.2-90b-vision-instruct';

function checkHealth() {
    console.log(`Checking health of NVIDIA NIM API (${MODEL})...`);
    
    const options = {
        hostname: 'integrate.api.nvidia.com',
        port: 443,
        path: '/v1/chat/completions',
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${API_KEY}`,
            'Content-Type': 'application/json',
        }
    };

    const body = JSON.stringify({
        model: MODEL,
        messages: [{ role: 'user', content: 'Health check. Reply with "OK".' }],
        max_tokens: 10
    });

    const req = https.request(options, (res) => {
        let data = '';
        res.on('data', (chunk) => data += chunk);
        res.on('end', () => {
            if (res.statusCode === 200) {
                console.log('Status: 200 OK');
                try {
                    const json = JSON.parse(data);
                    console.log('Response:', json.choices[0].message.content.trim());
                } catch (e) {
                    console.log('Response (raw):', data.substring(0, 100));
                }
            } else {
                console.error(`Status: ${res.statusCode}`);
                console.error('Response:', data);
            }
        });
    });

    req.on('error', (e) => console.error('Error:', e.message));
    req.write(body);
    req.end();
}

function logCommand(cmd, args) {
    const logPath = path.join(__dirname, '.planning', 'logs', 'autonomous.log');
    const logDir = path.dirname(logPath);
    if (!fs.existsSync(logDir)) fs.mkdirSync(logDir, { recursive: true });
    const entry = `[${new Date().toISOString()}] ${cmd} ${args.join(' ')}\n`;
    fs.appendFileSync(logPath, entry);
}

function handleState(args) {
    const statePath = path.join(__dirname, '.planning', 'global_state.json');
    let state = {};
    if (fs.existsSync(statePath)) {
        state = JSON.parse(fs.readFileSync(statePath, 'utf8'));
    }

    const action = args[0];
    const key = args[1];
    const val = args[2];

    if (action === 'set') {
        state[key] = val;
        fs.writeFileSync(statePath, JSON.stringify(state, null, 2));
        console.log(`✓ Set ${key}=${val}`);
    } else if (action === 'get') {
        console.log(state[key] || 'undefined');
    } else {
        console.log('Usage: node overlord.js state <set|get> <key> [val]');
    }
}

async function handleTrading(args) {
    const subCmd = args[0];
    const client = new StakeClient();

    if (subCmd === 'balance') {
        console.log('Checking Stake.com balance...');
        const data = await client.getBalance();
        if (data && data.user) {
            console.log(`✓ Logged in as: ${data.user.name}`);
            data.user.balances.forEach(b => {
                if (parseFloat(b.available.amount) > 0) {
                    console.log(`  - ${b.available.amount} ${b.available.currency.toUpperCase()}`);
                }
            });
        } else {
            console.log('✗ Failed to fetch balance. Check STAKE_API_KEY in .env');
        }
    } else if (subCmd === 'live') {
        console.log('Fetching live cricket matches from Stake...');
        const data = await client.getLiveCricket();
        if (data && data.sport && data.sport.activeMatches) {
            data.sport.activeMatches.forEach(match => {
                console.log(`\nMatch: ${match.name} (ID: ${match.id})`);
                match.markets.forEach(mkt => {
                    if (mkt.name.toLowerCase().includes('winner')) {
                        console.log(`  Market: ${mkt.name}`);
                        mkt.outcomes.forEach(oc => {
                            console.log(`    - ${oc.name}: ${oc.odds} (ID: ${oc.id})`);
                        });
                    }
                });
            });
        } else {
            console.log('✗ No active matches found or API error.');
        }
    } else if (subCmd === 'bet') {
        const [outcomeId, amount] = args.slice(1);
        if (!outcomeId || !amount) {
            console.log('Usage: node overlord.js trading bet <outcomeId> <amount>');
            return;
        }
        console.log(`Placing bet on ${outcomeId} for ${amount} USDT...`);
        const result = await client.placeBet(outcomeId, parseFloat(amount));
        if (result) {
            console.log('✓ Bet Placed:', JSON.stringify(result, null, 2));
        } else {
            console.log('✗ Bet Failed.');
        }
    } else {
        console.log('Usage: node overlord.js trading <balance|live|bet>');
    }
}

function checkSystem() {
    const scratchDir = path.resolve(__dirname, '..');
    console.log(`Checking system visibility: ${scratchDir}`);
    try {
        const files = fs.readdirSync(scratchDir);
        console.log('Files in scratch:');
        files.forEach(f => console.log(`  - ${f}`));
    } catch (e) {
        console.error('✗ Failed to read scratch directory');
        console.error(e.message);
    }
}

async function handleVision() {
    console.log('👀 Vision Mode: Capturing Stake.pet screen...');
    const client = new StakeClient();
    try {
        await client.browser.init();
        const screenshotPath = path.join(__dirname, 'scratch', 'stake_view.png');
        const scratchDir = path.dirname(screenshotPath);
        if (!fs.existsSync(scratchDir)) fs.mkdirSync(scratchDir, { recursive: true });
        
        await client.browser.page.screenshot({ path: screenshotPath, fullPage: true });
        console.log(`✓ Screenshot saved to ${screenshotPath}`);

        const imageBase64 = fs.readFileSync(screenshotPath).toString('base64');

        console.log(`🤖 Analyzing with ${MODEL}...`);
        const response = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: MODEL,
                messages: [
                    {
                        role: 'user',
                        content: [
                            { type: 'text', text: 'Identify all live cricket matches in this image. List the match name, the two teams, and the current odds for both teams if visible. Focus on the ones with blue odds buttons.' },
                            { type: 'image_url', image_url: { url: `data:image/png;base64,${imageBase64}` } }
                        ]
                    }
                ],
                max_tokens: 1024
            })
        });

        const data = await response.json();
        if (data.choices && data.choices[0]) {
            console.log('\n--- AI Vision Analysis ---\n');
            console.log(data.choices[0].message.content);
        } else {
            console.error('Vision analysis failed:', JSON.stringify(data));
        }
    } catch (err) {
        console.error('Vision process failed:', err.message);
    } finally {
        await client.browser.close();
    }
}

async function main() {
    const args = process.argv.slice(2);
    const cmd = args[0];

    if (cmd) {
        logCommand(cmd, args.slice(1));
    }

    if (cmd === 'health') {
        if (args.includes('--system')) checkSystem();
        else checkHealth();
    } else if (cmd === 'state') {
        handleState(args.slice(1));
    } else if (cmd === 'trading') {
        await handleTrading(args.slice(1));
    } else if (cmd === 'vision') {
        await handleVision();
    } else {
        console.log('Usage: node overlord.js <command>');
        console.log('Commands:');
        console.log('  health   - Check NVIDIA API status (--system for directory check)');
        console.log('  state    - Manage persistent state (set/get)');
        console.log('  trading  - Stake.com API interactions (balance/live/bet)');
        console.log('  vision   - Analyze Stake.pet live screen using 90B Vision model');
    }
}

main();
