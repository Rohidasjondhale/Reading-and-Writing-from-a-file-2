const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;

    if (url === '/') {
        let message = '';
        try {
            message = fs.readFileSync('message.txt', 'utf8');
        } catch (err) {
            message = ''; 
        }

        res.setHeader('Content-Type', 'text/html');
        res.write(`
            <html>
            <head><title>Message Form</title></head>
            <body>
                <p>${message ? message : 'No message yet'}</p>
                <form action="/message" method="POST">
                    <input type="text" name="message" placeholder="Type message here" />
                    <button type="submit">Send</button>
                </form>
            </body>
            </html>
        `);
        return res.end();
    }

    if (url === '/message' && method === 'POST') {
        const body = [];
        req.on('data', chunk => {
            body.push(chunk);
        });

        req.on('end', () => {
            const parsedBody = Buffer.concat(body).toString();
            const message = parsedBody.split('=')[1]; 

            fs.writeFile('message.txt', message, err => {
                res.statusCode = 302; 
                res.setHeader('Location', '/');
                return res.end();
            });
        });
    }
});

server.listen(3000, () => {
    console.log('Server running');
});
