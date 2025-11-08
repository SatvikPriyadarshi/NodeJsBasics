const fs  = require("fs")
const http = require("http")
const url = require("url"); 
const server = http.createServer((req, res)=>{
      const location = url.parse(req.url,true)
      const filename = location.pathname.slice(1)
      const path = `./ui/${filename}.html`

      try{
        const data =  fs.readFileSync(path)
        res.writeHead(200, {'Content-Type': 'text/html'})
        res.write(data)
        res.end()
      }
      catch(err){
        res.write(err.message)
        res.end()
      }
    
})

server.listen(8080)