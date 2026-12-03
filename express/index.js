//ALWAYS UPDATE THIS FILE WHEN YOU CREATE A NEW ROUTE OR CONTROLLER

import express from 'express'
import chalk from 'chalk'
//update routes 
//import userRoute from './Routes/userRoute.js'

const app=express()  

app.use(express.json())//middleware

//update
//app.use('/user',userRoute)


//endpoints
app.get('/health',(req,res)=>{
    res.json({status: 'ok'})
})
/* testing the server
app.get('/all',(req, res)=>{
    res.json(users)
})
*/
//create a server
app.listen(3003,()=>{
    console.log(chalk.magenta('server is running on http://localhost:3003'))
})    