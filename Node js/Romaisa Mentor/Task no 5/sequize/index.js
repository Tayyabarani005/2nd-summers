const express = require('express');
var bodyParser = require('body-parser');
const app = express();
require('./models/index.js');

app.use(bodyParser.json());

app.get('/',(req,res)=>{
    res.send('Hello World!');
})
app.listen(3000,()=>{
    console.log('Server is running on port 3000');
})