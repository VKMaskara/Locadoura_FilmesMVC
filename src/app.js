const express = require("express")
const app = express()
app.use(express.json())

app.get("/", (req, res) => {
   return res.send("Locadora do Kauê")
})

module.exports = app