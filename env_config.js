const http = require('http');

// 1. Port from env OR CLI OR fallback
const PORT = process.env.PORT || process.argv[2] || 3000;

// 2. Create server
const server = http.createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/') {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        return res.end('OK');
    }

    // fallback for other routes
    res.statusCode = 404;
    res.end('Not Found');
});

// 3. Start server
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});