import express from "express";
import bookdataConnection from "./utils/db.js"

import bookRouter from "./routes/routes.js"
import cors from "cors";

const app= express();
 app.use (express.json());
 app.use(cors());

bookdataConnection();

app.get('/',(req,res)=>{
    res.send("hello react")
})

app.use("/bookdemo",bookRouter)

app.listen(8000,()=>{
    console.log('port connect on 8000 successfully')
})



// import express from 'express'
// import dataBaseCon from './utils/db.js'
// import bookRouter from "./routes/routes.js";

// const app=express();
// app.use(express.json());   

// dataBaseCon();

// app.get('/',(req,res)=>{
// res.send('hello react')
// })

// app.use('/book',bookRouter)

// app.listen(8000,()=>{
//     console.log('listening port on 8000 successfully')
// })



