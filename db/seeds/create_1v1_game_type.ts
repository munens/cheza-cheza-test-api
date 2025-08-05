import { Knex } from 'knex';

const tableName = 'game_types';

export async function seed(knex: Knex): Promise<void> {
	// Deletes ALL existing entries
	await knex(tableName).del();

	// Inserts seed entries
	await knex(tableName).insert([
		{
			name: '1v1',
			gameLength: 60000,
			questionCount: 20
		},
	]);
}
