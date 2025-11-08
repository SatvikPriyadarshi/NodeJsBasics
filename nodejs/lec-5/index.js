const express  = require('express'); 
const app = express(); 
const path = require('path');

app.use(express.json()); 
app.use(express.urlencoded({extended: true}));
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));

app.get("/", function(req, res){
    res.render('index');
}); 
app.get("/profile/:username", function(req, res){
    // req.params.username
    res.send(req.params.username);
})

app.get("/author/:username/:age", function(req, res){
    // Accessing req.params.username and req.params.age
    res.send(`Welcome, ${req.params.username} of age ${req.params.age}`);
});



app.listen(3000, function(){
    console.log("running on port 3000")
})