const express = require('express')
const cors = require('cors')

const server = express()
const PORT = 3000

server.use(express.json())
server.use(cors())

server.get('/second', (req,res) => {
    return res.status(200).json({data:["Masodik H2","Masodik P"]}).end()
})

server.post('/third', (req,res) => {
    return res.status(200).json({'message':'Sikeres bejelentkezés'}).end()
})

server.get('/fourth', (req,res) => {
    return res.status(200).json({data:{list:["elso","masodik","harmadik","negyedik"]}}).end()
})

server.listen(PORT, ()=>{console.log("Fut ezen a porton: " + PORT)})
