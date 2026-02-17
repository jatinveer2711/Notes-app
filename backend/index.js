import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import userRouter from './routes/user.route.js'
import notesRouter from './routes/notes.route.js'
import cors from 'cors'
const app  = express()
app.use(express.json())
app.use(cors())

dotenv.config()
const port = process.env.PORT || 5000
const Mongo_URI = process.env.MONGO_URI

// database code her

mongoose.connect(Mongo_URI)
.then(()=>console.log("mongoDb is connected"))
.catch((error=>console.log(error)
))



app.get('/',(req,res)=>{
    res.send('hello world')
});

app.use('/api/user' , userRouter);
app.use('/api/notes' , notesRouter);

app.listen(port , ()=>{
    console.log(` app listen on this ${port} port`);
});