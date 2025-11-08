const fs  =require('fs')

// fs.writeFile('hey.txt',"hey hello kaise ho ",function(err){
//         if(err) console.log(err) ;
//         else console.log("done")
// }) 


// fs.appendFile('hey.txt',"m to thk hu ",function(err){
//         if(err) console.log(err) ;
//         else console.log("done")
// }) 

// fs.rename('hey.txt', 'hello.txt', function(err){
//     if(err) console.log(err)
//     else console.log("done")
// })

// fs.copyFile("hello.txt", "./copy/chacha.txt",function(err){
//     if(err)  console.log("err"); 
//     else console.log("done")
// })


fs.unlink("./copy", function(err){
    if(err) console.log(err.message)
    else console.log("remove")
})