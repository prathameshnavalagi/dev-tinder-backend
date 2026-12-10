const express = require('express');

const app = express();
const PORT = 7777;

// app.use("/", (req, res)  => {
//     res.send("home");
// });

app.use("/test", (req, res)  => {
    res.send("test");
});

app.use("/hello", (req, res)  => {
    res.send("hello");
});

app.listen(PORT, ()=>{
    console.log("Server is listening on ", PORT);
})