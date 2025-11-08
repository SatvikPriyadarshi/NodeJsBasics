const http = require("http")

const fs = require("fs")
const server = http.createServer(function(req, res){
    // fs.readFile('sample.txt', (err, data)=>{
    //     if(err){
    //         res.write("Failed to read the file")
    //         res.end()
    //     }
    //     else{
    //         res.write(data)
    //         res.end()
    //     }
    // })

    // fs.writeFile("hii.txt", "My name is satvik ", function(err){
    //     if(err){
    //         res.write("Error found ")
    //     }
    //     else{
    //         res.write("file Created")
    //         res.end()
    //     }
    // })


    // fs.appendFile("hii.txt", "My name is tanisha ", function(err){
    //     if(err){
    //         res.write("Error found ")
    //     }
    //     else{
    //         res.write("file Created")
    //         res.end()
    //     }
    // })

    // fs.rename("hii.txt","doc.txt", function(err){
    //     if(err){
    //         res.write("Error found ")
    //     }
    //     else{
    //         res.write("file renamed")
    //         res.end()
    //     }
    // })

    fs.unlink("sample.txt", function(err){
        if(err){
            res.write("Error found ")
            res.end()
        }
        else{
            res.write("file deleted")
            res.end()
        }
    })
})

server.listen(8080)


/*
fs.readFile()
fs.writeFile()
fs.appendFile()
fs.rename()
fs.unlink
*/