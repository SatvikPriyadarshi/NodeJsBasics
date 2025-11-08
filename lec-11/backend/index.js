const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer(function (req, res) {
    // Setting CORS headers
    res.setHeader('Access-Control-Allow-Origin', 'http://127.0.0.1:5500');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    const method = req.method;
    const url = new URL(req.url, `http://${req.headers.host}`);
    const filename = url.searchParams.get('filename');
    const storagePath = './storage';

    // Handle CORS preflight request
    if (method === 'OPTIONS') {
        res.writeHead(204); // 204 No Content
        return res.end(); // End the response early
    }

    if (method === 'POST') {
        let data = '';
        req.on('data', (chunk) => {
            data += chunk.toString();
        });

        req.on('end', () => {
            try {
                const obj = JSON.parse(data);
                if (!fs.existsSync(storagePath)) {
                    fs.mkdirSync(storagePath); // Create storage directory if it doesn't exist
                }
                fs.writeFileSync(path.join(storagePath, obj.filename), obj.content);
                res.writeHead(200, { 'Content-Type': 'text/plain' });
                res.write("File created successfully");
            } catch (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.write("Error: Unable to create file");
            }
            res.end(); // Make sure to end the response
        });

    } else if (method === 'GET') {
        try {
            if (!fs.existsSync(storagePath)) {
                fs.mkdirSync(storagePath); // Ensure storage exists for GET as well
            }
            const files = fs.readdirSync(storagePath);
            const data = files.map((file) => {
                const content = fs.readFileSync(path.join(storagePath, file), 'utf-8');
                return { filename: file, content: content };
            });
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.write(JSON.stringify(data));
        } catch (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.write("Error: Unable to read files");
        }
        res.end(); // End the response after sending the data

    } else if (method === 'DELETE' && filename) {
        const filePath = path.join(storagePath, filename);
        if (fs.existsSync(filePath)) {
            fs.unlink(filePath, (err) => {
                if (err) {
                    res.writeHead(500, { 'Content-Type': 'text/plain' });
                    res.write("Error: Unable to delete file");
                } else {
                    res.writeHead(200, { 'Content-Type': 'text/plain' });
                    res.write("File deleted successfully");
                }
                res.end(); // End the response after delete operation
            });
        } else {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.write("File not found");
            res.end(); // End the response if the file is not found
        }
    } else if (method === 'PUT') {
        let data = '';
        req.on('data', (chunk) => {
            data += chunk.toString();
        });

        req.on('end', () => {
            try {
                const obj = JSON.parse(data);
                const filePath = path.join(storagePath, obj.filename);
                if (fs.existsSync(filePath)) {
                    fs.writeFileSync(filePath, obj.content);
                    res.writeHead(200, { 'Content-Type': 'text/plain' });
                    res.write("File updated successfully");
                } else {
                    res.writeHead(404, { 'Content-Type': 'text/plain' });
                    res.write("File not found");
                }
            } catch (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.write("Error: Unable to update file");
            }
            res.end(); // End the response after updating the file
        });
    } else {
        // Handle unknown routes
        res.writeHead(405, { 'Content-Type': 'text/plain' });
        res.write("Method not allowed");
        res.end(); // End the response for unsupported methods
    }
});

server.listen(8080, () => {
    console.log("Server is listening on port 8080");
});
