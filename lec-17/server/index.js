const http = require("http");
const multer = require("multer");
const fs = require('fs');
const sharp = require("sharp");

// Storage configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'data'); // Destination folder
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname); // Save with the original name
    }
});

const upload = multer({ storage: storage });

// Parse form data manually
const parseFormData = (req) => {
    return new Promise((resolve, reject) => {
        const chunks = [];
        req.on('data', (chunk) => {
            chunks.push(chunk);
        });
        req.on('end', () => {
            const body = Buffer.concat(chunks).toString();
            const params = new URLSearchParams(body);
            resolve(Object.fromEntries(params.entries()));
        });
        req.on('error', reject);
    });
};

// Server setup
const server = http.createServer((req, res) => {
    if (req.method === 'POST') {
        // File upload with multer
        upload.single('image')(req, res, async (err) => {
            if (err) {
                res.writeHead(500, {
                    'Access-Control-Allow-Origin': 'http://127.0.0.1:5500',
                    'Access-Control-Allow-Methods': 'POST'
                });
                res.write("Error uploading file");
                res.end();
            } else {
                try {
                    // Parse width and height from form data
                    const dimension = await parseFormData(req);
                    const width = Number(dimension.width);
                    const height = Number(dimension.height);

                    // Access the uploaded file's path from req.file
                    const buffer = fs.readFileSync(req.file.path);

                    // Resize the image using sharp and save to the 'data' directory
                    const outputFilePath = `data/cropped_${req.file.originalname}`;
                    await sharp(buffer)
                        .resize(width, height)
                        .toFile(outputFilePath); // Save cropped image in the 'data' folder

                    // Redirect to localhost:8080 with a success message
                    res.writeHead(302, {
                        'Location': `http://localhost:8080?success=true`,
                        'Access-Control-Allow-Origin': 'http://127.0.0.1:5500',
                        'Access-Control-Allow-Methods': 'POST'
                    });
                    res.end();
                } catch (resizeError) {
                    res.writeHead(500, {
                        'Access-Control-Allow-Origin': 'http://127.0.0.1:5500',
                        'Access-Control-Allow-Methods': 'POST'
                    });
                    res.write("Failed to crop image");
                    res.end();
                }
            }
        });
    } else if (req.method === 'GET') {
        // Handling the GET request to display the success message
        const url = new URL(req.url, `http://${req.headers.host}`);
        const success = url.searchParams.get("success");

        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.write('<!DOCTYPE html><html><head><title>Image Crop</title></head><body>');

        // Display success message if redirected
        if (success === 'true') {
            res.write('<h1>Image has been successfully cropped and saved!</h1>');
        }

        res.write('<form method="POST" action="http://localhost:8080" enctype="multipart/form-data">');
        res.write('<input type="file" name="image" accept="image/*" /><br><br>');
        res.write('<input type="number" name="width" placeholder="Image width" /><br><br>');
        res.write('<input type="number" name="height" placeholder="Image height" /><br><br>');
        res.write('<button type="submit">Upload and Crop Image</button>');
        res.write('</form></body></html>');
        res.end();
    } else {
        res.writeHead(405, {
            'Access-Control-Allow-Origin': 'http://127.0.0.1:5500',
            'Access-Control-Allow-Methods': 'POST'
        });
        res.end("Only POST method is allowed");
    }
});

// Listening on port 8080
server.listen(8080, () => {
    console.log("Server running on port 8080");
});
