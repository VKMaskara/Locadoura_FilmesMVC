const FilmeModel = require('../models/FilmeModel')
const connection = require('../database/connection') // Importado para buscar os gêneros no loop

const FilmeController = {
    async getAllFilme(req, res) {
        try {
            const filmes = await FilmeModel.findAll()
            return res.json(filmes)
        } catch (error) {
            return res.status(500).json({ error: "Erro ao buscar filmes." })
        }
    },

    async createFilme(req, res) {
        try {
            const { titulo, diretorId, generos } = req.body

            if (!titulo || !diretorId || !generos) {
                return res.status(400).json({ error: "Campos obrigatórios ausentes (titulo, diretorId, generos)." })
            }

            const filmeId = await FilmeModel.create(
                { titulo, diretorId }, 
                generos
            )

            return res.status(201).json({ id: filmeId })
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao criar filme." })
        }
    },

    async getFilmeById(req, res) {
        try {
            const { id } = req.params
            const filme = await FilmeModel.findById(id)

            if (!filme) {
                return res.status(404).json({ error: "Filme não encontrado." })
            }

            return res.status(200).json(filme)
        } catch (error) {
            return res.status(500).json({ error: "Erro ao buscar o filme." })
        }
    },

    // CORRIGIDO: Agora chamando o método correto do seu Model
    async getfilmesByFiltro(req, res) {
        try {
            const { titulo, genero, diretor } = req.query

            // Mudamos de .findByTitulo para .search, passando o objeto de filtros
            const filmes = await FilmeModel.search({ titulo, genero, diretor })

            // Loop para injetar os gêneros em cada filme retornado na pesquisa
            for (let filme of filmes) {
                const generosExibicao = await connection('generos')
                    .join('filmes_generos', 'generos.id', 'filmes_generos.genero_id')
                    .where('filmes_generos.filme_id', filme.id)
                    .select('generos.id', 'generos.nome')

                filme.generos = generosExibicao
            }

            return res.json(filmes)
        } catch (error) {
            console.error(error) // Importante para você ver no terminal se o banco reclamar de algo
            return res.status(500).json({ error: "Erro ao buscar filmes por filtro." })
        }
    }
}

module.exports = FilmeController