const connection = require("../database/connection")

const testConnection = async (req, res) => {
    try {
        await connection.raw("SELECT 1+1 as result")

        return res.json({ mensagem: "O banco de dados esta conectato ;)" })
    } catch (error) {
        return res.status(500).json({
            mensagem: "Erro ao conectar o banco :/",
            error: error
        })
    }
}

const listTables = async (req, res) => {
    try {
        const table = await connection.raw(
            "SELECT name FROM sqlite_master WHERE type ='table'"
        )
        return res.json(table)
    } catch (error) {
        return res.status(500).json(error)
    }
}

module.exports = {
    testConnection,
    listTables
}