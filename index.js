const express = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended : true}));
const path = require('path'); 
app.use(express.static(path.join(__dirname,'public')));   


app.get("/", function(req, res) {
    res.render("index");
});
app.get("/profile/:gg", function(req, res) {
    res.send(`welcome, ${req.params.gg}`);
});
app.set('view engine', 'ejs');
app.listen(3000, function() {
    console.log("Server is running on port 3000");
});