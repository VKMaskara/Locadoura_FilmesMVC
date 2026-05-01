const express = require("express")

const router = express.Router()

const testController = require("../controllers/testeController")

router.get("/", testController.testConnection)

module.exports = router