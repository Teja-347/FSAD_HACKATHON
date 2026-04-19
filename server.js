const express = require("express");
const bodyParser = require("body-parser");
const db = require("./db");

const app = express();

app.set("view engine","ejs");
app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended:true}));

// HOME
app.get("/",(req,res)=>{
res.render("index");
});

// LOGIN PAGE
app.get("/login",(req,res)=>{
res.render("login");
});

// REGISTER PAGE
app.get("/register",(req,res)=>{
res.render("register");
});

// DASHBOARD
app.get("/dashboard",(req,res)=>{
res.render("dashboard");
});

// SHOW EVENTS
app.get("/events",(req,res)=>{
db.query("SELECT * FROM events",(err,result)=>{
if(err) throw err;
res.render("events",{events:result});
});
});

// CREATE EVENT PAGE
app.get("/create-event",(req,res)=>{
res.render("create-event");
});

// INSERT EVENT
app.post("/create-event",(req,res)=>{
const {title,date,location}=req.body;

db.query(
"INSERT INTO events(title,date,location) VALUES (?,?,?)",
[title,date,location],
(err)=>{
if(err) throw err;
res.redirect("/events");
});
});

app.listen(3000,()=>{
console.log("Server running on http://localhost:3000");
});