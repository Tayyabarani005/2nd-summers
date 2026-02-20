const fs = require('fs'); //This fs is built in module so there is no need to give path

//Creating file
//Synchronus call
fs.writeFileSync('./text.txt','Hello world');
//Asynchronous call
fs.writeFile('./text.txt','Hello world async',(err)=>{})

//Reading file
//Synchronus call
//it returns value
const res = fs.readFileSync('./contact.txt','utf-8')
console.log(res);
//asynchronous call
//it doesnot return 
//it expect the callback

fs.readFile('./contact.txt','utf-8',(err,res)=>{
    if(err){
        console.log("Error",err)
    }
    else{
        console.log(res);
    }
})

//Append data in to file
fs.appendFileSync('text.txt',new Date().getDate().toLocaleString());//jitni bar run kron gi utni bar ya add ho ga

//Copy File
fs.cpSync("./text.txt",'./Copy.txt')
//delete file
fs.unlinkSync("./Copy.txt")
//status of file
console.log(fs.statSync('./text.txt'))