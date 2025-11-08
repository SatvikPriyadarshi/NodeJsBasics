const mongoose = require('mongoose')

async function connectMongoDb(url){
    // MongoDB connection
    return mongoose.connect(url, { useNewUrlParser: true, useUnifiedTopology: true })
}

module.exports = {
    connectMongoDb,
};