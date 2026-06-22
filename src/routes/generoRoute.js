const express = require('express')
const route = express.Router()

const GeneroController = require('../controllers/generoController')

route.get('/', GeneroController.getAllGeneros)
route.post('/', GeneroController.createGeneros)

module.exports = route