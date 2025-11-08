// const http = require('http');
// const fs = require('fs');
// const url = require('url');

// const server = http.createServer((req, res) => {
//     if (req.url === '/favicon.ico') return res.end();

//     const log = `${new Date().toISOString()}: ${req.url} New Req Received\n`;
//     const myUrl = url.parse(req.url,true);

//     // Asynchronously append log to log.txt
//     fs.appendFile("log.txt", log, (err) => {
//         if (err) {
//             console.error("Failed to write to log file:", err);
//             // Optionally respond to the client even if logging fails
//             res.writeHead(500, { 'Content-Type': 'text/plain' });
//             return res.end("Internal Server Error");
//         }
//         // Respond to the client based on the URL
//         switch (myUrl.pathname) {
//             case "/":
//                 res.writeHead(200, { 'Content-Type': 'text/plain' });
//                 res.end("HomePage");
//                 break;
//             case "/about":
//                 const username = myUrl.query.myname 
//                 res.writeHead(200, { 'Content-Type': 'text/plain' });
//                 res.end(`hi i am ${username}`);
//                 break;
//             default:
//                 res.writeHead(404, { 'Content-Type': 'text/plain' });
//                 res.end("404 Not Found");
//         }
//     });
// });

// server.listen(8080, () => {
//     console.log("Server running on port 8080");
// });


const express = require("express");

const app = express();

// Route for homepage
app.get('/', (req, res) => {
    return res.send("Hello from homepage");
});

// Route for about page
app.get('/about', (req, res) => {
    return res.send("This is the about page ");
});

// Start the server using app.listen
app.listen(8080, () => {
    console.log("Server is running on port 8080");
});

