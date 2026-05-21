const http = require('http');

const PORT = process.env.PORT || process.argv[2] || 3000;

function setSecurityHeaders(res) {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('Access-Control-Allow-Origin', '*');
}

const server = http.createServer((req, res) => {
    try {
        setSecurityHeaders(res);

        // CORS preflight
        if (req.method === 'OPTIONS' && req.url === '/health') {
            res.statusCode = 204;
            return res.end();
        }

        // GET /health
        if (req.method === 'GET' && req.url === '/health') {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            return res.end(JSON.stringify({ ok: true }));
        }

        // GET /boom (simulate crash)
        if (req.method === 'GET' && req.url === '/boom') {
            throw new Error('Boom!');
        }

        // default
        res.statusCode = 404;
        res.end('Not Found');

    } catch (err) {
        // IMPORTANT: keep server alive
        res.statusCode = 500;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Internal Server Error');
    }
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});