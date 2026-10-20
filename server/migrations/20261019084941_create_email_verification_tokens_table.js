/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
    return knex.schema.createTable("email_verification_tokens", (table) => {
        table.increments("id").primary();
        table.integer("userId").unsigned().notNullable();
        table.string("tokenHash").notNullable().unique();
        table.timestamp("expiresAt").notNullable();
        table.timestamp("usedAt").nullable();
        table.timestamps(true, true);
        table.foreign("userId").references("users.id").onDelete("CASCADE");
    });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTable("email_verification_tokens");
};
