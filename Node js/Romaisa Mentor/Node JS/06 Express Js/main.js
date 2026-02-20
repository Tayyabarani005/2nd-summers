const express = require('express');
const app = express();
app.get('/', (req, res) => {
    return res.send("Hello from Home Page");
})
app.get('/about', (req, res) => {
    return res.send(`Hello ${req.query.name}`);
})
app.listen(8000, () => {
    console.log("Server is running on port 8000"); //As now express use http server by its own it have built in it make our work easier 
})
