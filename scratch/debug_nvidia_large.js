const https = require('https');
const API_KEY = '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';

async function testLargePrompt() {
    console.log(`Testing large prompt for 90B Vision`);
    const largeSystem = 'A'.repeat(50000); // 50k chars
    const data = JSON.stringify({
        model: 'meta/llama-3.2-90b-vision-instruct',
        messages: [
            { role: 'system', content: largeSystem },
            { role: 'user', content: 'Hello' }
        ],
        max_tokens: 10
    });

    const options = {
        hostname: 'integrate.api.nvidia.com',
        port: 443,
        path: '/v1/chat/completions',
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${API_KEY}`,
            'Content-Type': 'application/json'
        }
    };

    return new Promise((resolve) => {
        const req = https.request(options, (res) => {
            console.log(`Status: ${res.statusCode}`);
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                if (res.statusCode !== 200) console.log(`Body: ${body}`);
                resolve(res.statusCode);
            });
        });
        req.on('error', (e) => {
            console.error(e);
            resolve(500);
        });
        req.write(data);
        req.end();
    });
}

testLargePrompt();
