const https = require('https');
const API_KEY = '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';

async function testModel(modelId) {
    console.log(`Testing model: ${modelId}`);
    const data = JSON.stringify({
        model: modelId,
        messages: [{ role: 'user', content: 'Hello' }],
        max_tokens: 10
    });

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

    return new Promise((resolve) => {
        const req = https.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                console.log(`Status: ${res.statusCode}`);
                console.log(`Body: ${body}`);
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

testModel('meta/llama-3.2-90b-vision-instruct');
