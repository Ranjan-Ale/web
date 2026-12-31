const express = require("express");

const app = express();

app.get("/home", (req, res)=>{
    res.send("this is home.");
})

const PORT = 3000;

app.listen(PORT, ()=>{
    console.log("server is running at ", PORT);
})