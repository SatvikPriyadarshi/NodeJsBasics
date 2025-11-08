const http = require("http");

const server = http.createServer(function(req , res){
    // res.write("satvik")
    const ui = `
        <div style = "width:200px; height: 200px; background: deeppink; display:flex; justify-content: center; align-items:center; border-radius:32px">
            <h1 style = "font-family:sans-serif; color :white">Satvik</h1>
        </div> 
    `
   // res.writeHead(200, {'Content-Type': 'text/plain'})

    res.write(ui)
    res.end()
})

server.listen(8080)


/* 
    Response related functions
    1. end()-->disconnet the user from sever /// stateless protocols
    2. write()--> to send response or result 


    Module (built-in)
    1. http : -> to create a server
*/