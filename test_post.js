const https = require('http');

const data = JSON.stringify({
    firstName: 'Test',
    lastName: 'User',
    email: `test${Date.now()}@example.com`
});

const options = {
    hostname: 'localhost',
    port: 5001,
    path: '/api/users',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
    }
};

const req = https.request(options, (res) => {
    console.log(`StatusCode: ${res.statusCode}`);

    res.on('data', (d) => {
        process.stdout.write(d);
    });
});

req.on('error', (error) => {
    console.error(error);
});

req.write(data);
req.end();
