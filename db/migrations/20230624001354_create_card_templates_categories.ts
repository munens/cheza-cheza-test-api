import { Knex } from 'knex';

const tableName = 'card_templates_categories';

export async function up(knex: Knex): Promise<void> {
	return knex.schema.createTable(tableName, (table) => {
		table.increments('id', {primaryKey: true});
		table.integer('cardTemplateId')
			.notNullable()
			.references('id')
			.inTable('card_templates')
			.onDelete('CASCADE');
		table.integer('categoryId')
			.notNullable()
			.references('id')
			.inTable('categories')
			.onDelete('CASCADE');
		table.datetime('createdAt', {useTz: true}).defaultTo(knex.fn.now());
		table.datetime('deletedAt', {useTz: true})
			.nullable()
			.defaultTo(null);
	});
}

export async function down(knex: Knex): Promise<void> {
	return knex.schema.dropTable(tableName);
}

