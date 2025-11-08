 //event loop is method to findout the response using 
 // callback function in node js


//server usign http module or nginx apache we can create server using this method

//input ->request output ->response 

    // const http =    require("http")
    // const server = http.createServer(function(req, res){
    //     // res.writeHead(200,{'Content-Type': 'text/plain'})
    //     // res.writeHead(200,{'Content-Type': 'audio/mp3'})
    //     // res.writeHead(200,{'Content-Type': 'application/pdf'})
    //     // res.writeHead(200,{'Content-Type': 'video/mp4'}) // for video type

    //     res.write("<h1 style = 'color :red'>running on 69098</h1>")
    //     res.end()
    // })
    // server.listen(8080)


    // response function 
    // 1. writeHead()
    // 2. Write ()
    // 3. end()

    // server ->browser (res) function use hoga 
    // browser->server(req) function use hoga


    const http = require("http")
    const url = require("url")
    const server = http.createServer(function(req, res){
        const info = url.parse(req.url, true)
        const query = info.query
        res.write(query.name)
        res.write(query.rollno)
        res.end()
    })

    server.listen(8080)


