// const http = require("http");
// const fs = require("fs");

// const server = http.createServer(function(req, res) {
//     // Read the PDF file
//     const data = fs.readFileSync("./files/html.pdf");
    
//     // Set response headers to indicate content type is PDF
//     res.writeHead(200, {
//         'Content-Type': 'application/pdf',
//         'Content-Disposition':'attachment; filename="demo.pdf" ',
//         'Content-Length': data.length
//     });
    
//     // Write the data to the response
//     res.write(data);
    
//     // End the response
//     res.end();
// });

// // Listen on port 6060
// server.listen(6060, () => {
//     console.log("Server is listening on port 6060");
// });



const http = require("http")
const fs = require("fs"); 
const url = require("url")

const getContentType = (filename)=>{
    const arr = filename.split(".")
    const ext = arr[arr.length-1]
    if(ext === "mp4"){
        return "video/mp4"
    }
    else if(ext === "pdf"){
        return "application/json"
    }
    else if(ext === "mp3"){
        return "audio/mp3"
    }
    else{
        return "application/unknown"
    }
}
const server = http.createServer(function(req, res){
    const location = url.parse(req.url, true)
     const query = location.query
     const path = `./files/${query.filename}`
     try{
        const data = fs.readFileSync(path)
        res.writeHead(200, {
           'Content-Type':getContentType(query.filename),
           'Content-Disposition': `attachment; filename="${query.filename}" `,
           'Content-Range' : data.length
        })
        res.write(data)
        res.end()
     }
     catch(err){
        res.writeHead(404, {'Content-Type': 'text/html'})
        res.write('404 : not found')
        res.end()
     }
    
})

server.listen(8080)
