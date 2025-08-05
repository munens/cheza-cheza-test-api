import { Knex } from 'knex';

const tableName = 'categories';

export async function seed(knex: Knex): Promise<void> {
	// Deletes ALL existing entries
	await knex(tableName).del();

	// Inserts seed entries
	await knex(tableName).insert([
		{
			name: 'Test category',
			description: 'This is a test category that happens to have Kenyan Football teams at the moment',
			callout: 'Try to guess the test category',
		},

	]);
}