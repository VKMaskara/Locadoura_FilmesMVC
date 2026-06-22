const DiretorModel = require('../models/DiretorModel')

const DiretorController = {
    async findAllDiretores(req, res) {
        const diretores = await DiretorModel.findAll()
        return res.json(diretores)
    },

    async createDiretor(req, res) {
        const { nome } = req.body
        const diretorId = await DiretorModel.create({ nome })
        return res.status(201).json({ id: diretorId })
    }
}

module.exports = DiretorController