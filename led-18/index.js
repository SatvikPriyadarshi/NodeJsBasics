const express =  require("express"); 
const app = express(); 
app.listen(8080)

app.use(express.static('public'))


app.get('/product' , (req, res)=>{
    const data =req.query
    res.json(data); 
})