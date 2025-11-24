/* Entry point for the NodeJs Application */

console.log("Starting my node js server")

//{express} -> This destructuring will not work here as there is no propery express which is being exported, it exports a function named createApplication()
const express = require('express')

//Creating a application
const APP1 = express()
const APP2 = express()

const PORT1 = 5000
const PORT2 = 7777

const server2 = APP2.listen(PORT2,()=>{
    console.log("Express Server 2 - started listening to requests at port: ",PORT2)
})

APP1.get('/',(req,res)=>{
    res.send("Hello World Node JS");
})

APP1.get('/hello',(req,res)=>{
    res.send("Hello World other sideeeeeeeeeeeee");
})

APP1.get('/test',(req,res)=>{
    res.send("Congratulations on geting to this page");
})

APP2.get('/',(req,res)=>{
    res.send("Hello from the other side - Adelle");
})

const server1 = APP1.listen(PORT1,()=>{
    console.log("Express Server 1 - started listening to requests at port: ",PORT1)
})


console.log("End of the file!");

