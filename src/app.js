const express = require('express');

const app = express();
const PORT = 7777;



app.use("/test", (req, res)  => {
    res.send("test");
});

app.post("/user", (req, res)  => {
    // save user data
    res.send({
        "mesage" : "saved user data sucessfully"
    });
});

app.get("/user", (req, res)  => {
    // get user data
    res.send({
        "mesage" : "user data fetched sucessfully"
    });
});

app.put("/user", (req, res)  => {
    //update all data
    res.send({
        "mesage" : "all user data updated sucessfully"
    });
});

app.patch("/user", (req, res)  => {
    //update specific data
    res.send({
        "mesage" : "specific user data updated sucessfully"
    });
});

app.delete("/user", (req, res)  => {
    //delete user data
    res.send({
        "mesage" : "user data deleted sucessfully"
    });
});



app.listen(PORT, ()=>{
    console.log("Server is listening on ", PORT);
})