import { Knex } from 'knex';

const tableName = 'card_templates';

export async function seed(knex: Knex): Promise<void> {
	// Deletes ALL existing entries
	await knex(tableName).del();

	// Inserts seed entries
	await knex(tableName).insert([
		{
			prompt: 'Gor Mahia FC',
			isActive: true,
			createdAt: new Date(),
		},
		{
			prompt: 'AFC Leopards',
			isActive: true,
			createdAt: new Date(),
		}
	]);
}
