const express = require('express')
const app = express(); 

app.use(function(req, res,next){
    console.log('hii this is middlewhere');
    next();
});
app.get('/', function(req, res){
    res.send("hello world") 
})
app.listen(8080)