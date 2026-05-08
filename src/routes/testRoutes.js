const express = require ("express")

const router = express.Router()

const testcontroller = require ("../controllers/testeController")

router.get("/", testcontroller.testConnection)

router.get("/tables", testcontroller.listTables)


module.exports = router