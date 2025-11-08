// console.log("Welcome user")

// const convertToLowerCase = require("./conver-to-lowercase")

// convertToLowerCase.lowerCase('SATVIK &')
// convertToLowerCase.upperCase('helllo')  



const http = require("http")
const server = http.createServer(function(req, res){
    res.end("hello");
})
server.listen(6262)