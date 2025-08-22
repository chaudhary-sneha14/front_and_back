import express from 'express'
import axios from 'axios'
import cors from 'cors'

const app= express()
app.use(cors())

app.get('/api/products',async(req,res)=>{

    const response = await axios.get('https://fakestoreapi.com/products')
    res.send(response.data)
})

app.listen(3000,console.log("Running"))