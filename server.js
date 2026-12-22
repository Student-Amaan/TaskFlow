
require("dotenv").config()
const express = require("express")
const connectDB = require("./config/db")



const app = express()

app.use(express.json())

const PORT = process.env.PORT || 5000

const startServer = async () => {
  try {
    connectDB()
    app.listen(PORT , () => {
      console.log(`app is listening on ${PORT}`);
    })
  } catch (error) {
    consol.log(error)
    process.exit(1)
  }
}

startServer()