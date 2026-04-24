const express = require("express")
const app = express()
app.use(express.json())

app.get("/", (req, res) => {
    res.send("Só pra ver seaprendi a o MVC")
})

module.exports = app