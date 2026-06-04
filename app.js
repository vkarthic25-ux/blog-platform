const express=require("express");
const bcrypt=require("bcrypt");
const session=require("express-session");
const methodOverride=require("method-override");

require("./db");

const User=require("./models/User");
const Post=require("./models/Post");
const Comment=require("./models/Comment");

const app=express();

app.set("view engine","ejs");

app.use(express.urlencoded({extended:true}));
app.use(express.static("public"));
app.use(methodOverride("_method"));

app.use(session({
secret:"blogsecret",
resave:false,
saveUninitialized:false
}));

app.get("/",async(req,res)=>{

const posts=await Post.find();

res.render("home",{posts});
});

app.get("/register",(req,res)=>{
res.render("register");
});

app.post("/register",async(req,res)=>{

const hash=await bcrypt.hash(req.body.password,10);

await User.create({
username:req.body.username,
email:req.body.email,
password:hash
});

res.redirect("/login");
});

app.get("/login",(req,res)=>{
res.render("login");
});

app.post("/login",async(req,res)=>{

const user=await User.findOne({
email:req.body.email
});

if(!user) return res.send("User Not Found");

const match=await bcrypt.compare(
req.body.password,
user.password
);

if(!match) return res.send("Wrong Password");

req.session.user=user.username;

res.redirect("/");
});

app.get("/add",(req,res)=>{
res.render("addPost");
});

app.post("/add",async(req,res)=>{

await Post.create({
title:req.body.title,
content:req.body.content,
author:req.session.user
});

res.redirect("/");
});

app.post("/comment/:id",async(req,res)=>{

await Comment.create({
postId:req.params.id,
username:req.session.user,
comment:req.body.comment
});

res.redirect("/");
});

app.listen(3000,()=>{
console.log("Server Running");
});