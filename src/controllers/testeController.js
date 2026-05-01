const connection = require("../database/connection")

const testConnection = async (req, res) => {
    try {
        await connection.raw("SELECT 1+1 as result")

        return res.json({mensagem: "O bando de dados esta conectato ;)"})
    } catch (error) {
        return res.status(500).json({ mensagem: "Erro ao conectar o banco :/",
        error: error
        })
    }
}

module.exports = {
    testConnection
}