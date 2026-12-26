const https = require('https');
const API_KEY = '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';

async function testComplexRequest() {
    console.log(`Testing complex request for 90B Vision`);
    const data = JSON.stringify({
        model: 'meta/llama-3.2-90b-vision-instruct',
        messages: [
            { role: 'system', content: 'You are a helpful assistant.' },
            { role: 'user', content: 'Hello' }
        ],
        stream: true,
        temperature: 0,
        top_p: 1,
        max_tokens: 1024,
        stop: ['<|eot_id|>'] // Typical Llama stop sequence
    });

    const options = {
        hostname: 'integrate.api.nvidia.com',
        port: 443,
        path: '/v1/chat/completions',
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${API_KEY}`,
            'Content-Type': 'application/json',
            'Accept': 'text/event-stream',
            'User-Agent': 'Cline/3.0.0', // Simulating Cline
            'X-Stainless-Lang': 'js',
            'X-Stainless-Package-Version': '4.0.0',
            'X-Stainless-OS': 'windows',
            'X-Stainless-Arch': 'x64',
            'X-Stainless-Runtime': 'node',
            'X-Stainless-Runtime-Version': 'v20.0.0'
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

testComplexRequest();
