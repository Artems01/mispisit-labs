exports.up = async function up(knex) {
  const hasWords = await knex.schema.hasTable('words');
  if (!hasWords) {
    await knex.schema.createTable('words', (table) => {
      table.increments('id').primary();
      table.string('word', 255).notNullable();
      table.string('translation', 255).notNullable();
      table.text('example').notNullable().defaultTo('');
      table.string('created_at', 64).notNullable();
    });
  }

  const hasNotifications = await knex.schema.hasTable('word_notifications');
  if (!hasNotifications) {
    await knex.schema.createTable('word_notifications', (table) => {
      table.increments('id').primary();
      table
        .integer('word_id')
        .notNullable()
        .unique()
        .references('id')
        .inTable('words')
        .onDelete('CASCADE');
      table.string('event_type', 64).notNullable().defaultTo('word_added');
      table.string('created_at', 64).notNullable();
      table.string('read_at', 64).nullable().defaultTo(null);
    });
  }
};

exports.down = async function down(knex) {
  await knex.schema.dropTableIfExists('word_notifications');
  await knex.schema.dropTableIfExists('words');
};