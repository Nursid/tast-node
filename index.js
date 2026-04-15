const express = require('express')
const router = require('./router/route')
const app = express()
const connectDb = require("./config/db")

connectDb()

app.use('/api',router)
app.get('/',(req, res)=>{
    return res.status(200).json({message: 'API is working'})
})

app.listen(4000, ()=>{
    console.log('Server is Running')
})