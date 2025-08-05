const express = require('express');
const path = require('path');
const bcrypt = require('bcrypt');
const collection = require('./config');

const app = express();
//Use EJS as the view engine.
app.set('view engine', 'ejs');

//Calling static file,
app.use(express.static("public/assets/"));
app.get("/", (req, res) => {
    res.render("index");
});

//Login view
app.get("/login", (req, res) => {
    res.render("login"); 
});
//Register view
app.get("/register", (req, res) => {
    res.render("register");
});

//Calling listening for server port
const port = 5000;
app.listen(port, () => {
   console.log(`Server is running on port ${port}`);
});