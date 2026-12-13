exports.up = async function up(knex) {
  const hasColumn = await knex.schema.hasColumn('words', 'part_of_speech');
  if (!hasColumn) {
    await knex.schema.alterTable('words', (table) => {
      table.string('part_of_speech', 64).notNullable().defaultTo('Не указано');
    });
  }
};

exports.down = async function down(knex) {
  const hasColumn = await knex.schema.hasColumn('words', 'part_of_speech');
  if (hasColumn) {
    await knex.schema.alterTable('words', (table) => {
      table.dropColumn('part_of_speech');
    });
  }
};