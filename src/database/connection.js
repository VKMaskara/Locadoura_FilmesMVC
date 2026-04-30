const knex = require("knex")
const config = require("../../knexfile")

const connection = knex(config.developmet)

module.exports = connection