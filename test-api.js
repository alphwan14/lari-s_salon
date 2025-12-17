// Test script for API endpoints
const http = require('http');

function testAPI() {
  const testData = {
    page: "/test",
    timestamp: new Date().toISOString(),
    userAgent: "Test User Agent",
    deviceType: "desktop"
  };

  const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/track',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(JSON.stringify(testData))
    }
  };

  const req = http.request(options, (res) => {
    console.log(`Status: ${res.statusCode}`);
    console.log(`Headers:`, res.headers);

    res.setEncoding('utf8');
    let body = '';
    res.on('data', (chunk) => {
      body += chunk;
    });
    res.on('end', () => {
      try {
        const response = JSON.parse(body);
        console.log('Response:', response);
      } catch (e) {
        console.log('Raw response:', body);
      }
    });
  });

  req.on('error', (e) => {
    console.error(`Problem with request: ${e.message}`);
  });

  req.write(JSON.stringify(testData));
  req.end();
}

testAPI();


