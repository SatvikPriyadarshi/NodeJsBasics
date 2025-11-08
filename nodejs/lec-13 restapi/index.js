const express = require('express');
const app = express();
const { connectMongoDb } = require('./connection');
const userRouter = require('./routes/user');
const { logReqRes } = require('./middlewares');

// Connect to MongoDB
connectMongoDb('mongodb://localhost:27017/youtubeapp');

// Middleware to parse JSON and URL-encoded data
app.use(express.urlencoded({ extended: false }));
app.use(express.json()); // Also useful for JSON body parsing
app.use(logReqRes('log.txt'));

// User routes
app.use('/user', userRouter);

// Start the server
app.listen(8080, () => {
    console.log("Server running on port 8080");
});
