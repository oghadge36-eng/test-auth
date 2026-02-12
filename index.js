const express = require("express");
const mongoose = require("mongoose");
const userModel = require("./modules/user");
const Path = require("path");
const cookieparser = require("cookie-parser");
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken');



const app = express()

//its a middleware
app.set("view engine", "ejs")
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(Path.join(__dirname, 'public')));
app.use(cookieparser());

//its a route which render us on main page
app.get('/', (req, res) => {
  res.render('main')
})

//to get data from database
app.post("/create", (req, res) => {
  const { Username, email, password } = req.body;

  bcrypt.genSalt(10, (err, salt) => {
    bcrypt.hash(password, salt, async (err, hash) => {
      const user = await userModel.create({
        Username,
        email,
        password: hash
      });

      const token = jwt.sign({email: email}, 'my-secret' );
      res.cookie('token', token);
      res.redirect("/login");

    });
  });

});

//to render the login page
app.get("/login",(req, res)=>{
  res.render("login")
})

//to login into site
app.post("/login", async (req,res)=>{

  let{email , password} = req.body;

  let user = await userModel.findOne({email})
  if(!user) res.send("user not found");

  const result =await bcrypt.compare( password, user.password);
   
       if(result){
       let token = jwt.sign({email}, 'shhhhhhhhh');
        res.cookie("token" , token)
        res.redirect("/")
       }
      else res.send("something wnt wrong")
  
  
})

//to log out from site
app.get("/logout", (req ,res)=>{
  res.cookie('token', "");
  res.redirect('/')
});



app.listen(4000, () => {
  console.log('Server is running on http://localhost:4000')
})  