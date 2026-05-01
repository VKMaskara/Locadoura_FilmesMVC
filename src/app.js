const express = require("express")

const testeRoutes = require("./routes/testeRoutes")

const app = express()

app.use(express.json())

app.get("/", (req, res) => {
   return res.send("Locadora do Kauê")
})

app.use("/test", testeRoutes)

module.exports = app