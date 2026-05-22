const FilmeModel = require('../models/FilmeModel')

const FilmeModel = {
    async getAllFilme(req, res){
        const filme = await FilmeModel.findAll()

        return res.json(filme)
    },

    async createFilme(req, res){
        const {
            titulo,
            diretorId,
            generos
        } = req.body

        const filmeId = await FilmeModel.create({
            titulo,
            diretorId
        }, generos)

        return res.status(201).json({id: filmeId})
    }

}

module.exports = FilmeModel