const express = require("express")

const testRoutes = require("./routes/testRoutes")
const generoRoutes = require("./routes/generoRoute")
const filmesRoutes = require("./routes/filmesRoute")
const diretorRoutes = require("./routes/diretorRoute")

const app = express()

app.use(express.json())
app.use("/generos", generoRoutes)
app.use("/filmes", filmesRoutes)
app.use("/diretores", diretorRoutes)

app.get("/", (req, res) => {
    return res.send("API DA LOCADORA FUNCIONANDO!")
})

app.use("/test", testRoutes)

module.exports = app