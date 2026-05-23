require('dotenv').config();

const express = require('express');
// import express from 'express'; both 1st ans second line are same but 1st is common js and 2nd is es6 module syntax
const app = express();
const port = 4000;
const github={
  "name": "Prince Raj",
  "email": "michael723183@gmail.com",
  "age": 22,
  "isStudent": true,
  "skills": ["JavaScript", "Node.js", "Express"],
  "address": {
    "city": "Delhi",
    "country": "India"
  }
}

app.get('/', (req, res) => {
  res.send('Hello World!');
}   ); 

app.get('/twitter',(req,res)=>{
    res.send('welcome to the world of twitter')
})
 
app.get('/login',(req,res)=>{
    res.send('<h1>please login here </h1>');
})

app.get('/youtube',(req,res)=>{
    res.send('<h1>welcome to youtube</h1>')
})
app.get('/github',(req,res)=>{
    res.json(github);
})
app.listen(process.env.PORT, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
// This is a simple Express.js server that listens on port 4000. It has two routes: the root route ("/") which responds with "Hello World!" and the "/twitter" route which responds with "welcome to the world of twitter". You can run this code by saving it in a file called index.js and running `node index.js` in your terminal. Then you can access the routes by going to http://localhost:4000/ and http://localhost:4000/twitter in your web browser.