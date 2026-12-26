const https = require('https');
const API_KEY = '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';

async function testStreaming() {
    console.log(`Testing streaming with meta/llama-3.2-90b-vision-instruct`);
    const data = JSON.stringify({
        model: 'meta/llama-3.2-90b-vision-instruct',
        messages: [
            { role: 'system', content: 'You are a helpful assistant.' },
            { role: 'user', content: 'Hello' }
        ],
        stream: true,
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
            'Accept': 'text/event-stream'
        }
    };

    return new Promise((resolve) => {
        const req = https.request(options, (res) => {
            console.log(`Status: ${res.statusCode}`);
            res.on('data', (chunk) => {
                console.log(`Chunk: ${chunk.toString().substring(0, 50)}...`);
            });
            res.on('end', () => {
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

testStreaming();
