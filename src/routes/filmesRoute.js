const express = require('express');
const route = express.Router()

const FilmesController = require('../controllers/filmeController')

route.get('/', FilmesController.getAllFilme)
route.post('/', FilmesController.createFilme)
route.get('/search', FilmesController.getfilmesByFiltro) // Rota para buscar filmes por filtro
route.get('/:id', FilmesController.getFilmeById)

module.exports = route