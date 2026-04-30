const app = require("./app")

const SERVER_PORT = 3000

app.listen(SERVER_PORT, () => {
    console.log(`A locadora está => http://localhost:${SERVER_PORT}`)
})