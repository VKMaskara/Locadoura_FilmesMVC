const { table } = require("../connection");

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
   return knex.schema.createTable("generos", (table) => {
    table.increments("id").primary()
    table.string("nome").notNullable
    table.timestamp(true,true)
   })
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promis0e<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTable("generos")
};
