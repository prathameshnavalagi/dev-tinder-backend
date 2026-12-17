const express = require('express');

const app = express();
const PORT = 7777;

app.use('/admin', (req, res, next)=>{
    console.log("calling middleware for admin");
    const token = 'abc';
    const isAuthorized = token ==='abc';
    if(!isAuthorized){
        console.log('unauthorized');
        res.status(401).send('unauthorized user');
    }else{
        next();
    }
});
app.get('/admin/getData', (req, res)=>{
    console.log('get data');
    res.send("fetched data sucessfully")
}); 

app.delete('/admin/deleteData', (req, res)=>{
    console.log('delete data');
    res.send("deleted data sucessfully")
}); 

app.listen(PORT, ()=>{
    console.log("Server is listening on ", PORT);
})