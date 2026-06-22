const connection = require('../database/connection')

const FilmeModel = {
    // 1. CORREÇÃO: Agora busca os filmes e anexa os gêneros de cada um
    async findAll() {
        const filmes = await connection('filmes').select('*')

        // Mapeia cada filme para buscar seus respectivos gêneros
        for (let filme of filmes) {
            const generos = await connection('generos')
                .join('filmes_generos', 'generos.id', 'filmes_generos.genero_id')
                .where('filmes_generos.filme_id', filme.id)
                .select('generos.id', 'generos.nome') // Traz dados limpos do gênero

            filme.generos = generos
        }

        return filmes
    },

    // 2. CORREÇÃO: Usando o construtor do Knex para garantir o ID gerado de forma segura
    async create(filme, generos) {
        const { titulo, diretorId } = filme

        // O método .insert do Knex retorna um array com os IDs gerados automaticamente
        const [filmeId] = await connection('filmes').insert({
            titulo: titulo,
            diretor_id: diretorId
        })
        
        // Se houverem gêneros, faz a inserção na tabela pivô
        if (generos && generos.length > 0) {
            const relacoes = generos.map((generoId) => ({
                filme_id: filmeId,
                genero_id: generoId
            }))

            await connection('filmes_generos').insert(relacoes)
        }
        
        return filmeId
    },

    async findById(id) {
        const filme = await connection('filmes')
            .where({ id })
            .first()

        if (!filme) return null

        const generos = await connection("generos")
            .join("filmes_generos", "generos.id", "filmes_generos.genero_id")
            .where("filmes_generos.filme_id", id)
            .select('generos.id', 'generos.nome') // Filtrando colunas repetidas

        return {
            ...filme,
            generos
        }
    },

    async search(filtros){
        const {titulo, genero, diretor} = filtros
        let query = connection('filmes')
        .leftJoin('filmes_generos', 'filmes.id', 'filmes_generos.filme_id')
        .leftJoin('generos', 'generos.id', 'filmes_generos.genero_id')
        .select(
            "filmes.id",
            'filmes.titulo',
            'filmes.diretor_id',
        )
        .distinct()

        if(titulo){
            query = query.where('filmes.titulo', 'like', `%${titulo}%`)
        }

        if (genero){
            query = query.where("generos.id", genero)
        }

        if (diretor){
            query = query.where('filmes.diretor_id', diretor)
        }

        return await query
    }
}

module.exports = FilmeModel