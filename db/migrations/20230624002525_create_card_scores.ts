import { Knex } from 'knex';

const tableName = 'card_scores';

export async function up(knex: Knex): Promise<void> {
	return knex.schema.createTable(tableName, (table) => {
		table.increments('id', {primaryKey: true});
		table.integer('cardId')
			.notNullable()
			.references('id')
			.inTable('cards')
			.onDelete('CASCADE');
		table.integer('gameId')
			.notNullable()
			.references('id')
			.inTable('game_types')
			.onDelete('CASCADE');
		table.integer('score', 20);
		table.datetime('createdAt', {useTz: true}).defaultTo(knex.fn.now());
		table.datetime('deletedAt', {useTz: true})
			.nullable()
			.defaultTo(null);
	});
}

export async function down(knex: Knex): Promise<void> {
	return knex.schema.dropTable(tableName);
}

