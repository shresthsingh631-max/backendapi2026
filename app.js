const express = require('express')
const app = express()
const port = 3000
const web = require('./routes/web')
const connectDB = require('./database/connectDB')
const cookieParser = require('cookie-parser')
const cors = require("cors");

app.use(
  cors({
    origin: "http://localhost:5173", // reat app
    credentials: true
  })
);





//connectdb
connectDB()

app.use(express.json()) //data get form body4
app.use(cookieParser()) //token get



//routes load localhost:3000/api
app.use('/api', web)

app.listen(port, () => {
  console.log(`server start localhost: ${port}`)
})

