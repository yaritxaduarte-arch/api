const express = require('express')
process.loadEnvFile()
const app = express()
const PORT = process.env.PORT
app.get('/',(req,res)=> {
    res.send("holii")
})
app.listen(3000,()=>{
    console.log("corriendo")
})