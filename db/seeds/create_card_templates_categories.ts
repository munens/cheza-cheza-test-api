import { Knex } from 'knex';

const tableName = 'card_templates_categories';

export async function seed(knex: Knex): Promise<void> {
	// Deletes ALL existing entries
	await knex(tableName).del();

	// Inserts seed entries
	await knex(tableName).insert([
		{
			cardTemplateId: 1,
			categoryId: 1
		},
		{
			cardTemplateId: 2,
			categoryId: 1
		}
	]);
}
