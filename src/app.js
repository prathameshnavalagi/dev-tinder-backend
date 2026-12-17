const express = require('express');

const app = express();
const PORT = 7777;



app.use("/user", (req, res, next)  => {
    console.log("route handler 1");
    // res.send("user fetched successfully 1");
    next();
});


app.use("/user", (req, res, next)  => {
    console.log("route handler 2");
    res.send("user fetched successfully 2");
    // next();
});


app.listen(PORT, ()=>{
    console.log("Server is listening on ", PORT);
})