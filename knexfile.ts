import {config as processEnvConfig} from 'dotenv';
import type {Knex} from 'knex';

processEnvConfig();

const {
	DATABASE_NAME,
	DATABASE_USER,
	DATABASE_PASSWORD,
	DATABASE_HOST,
	DATABASE_PORT,
} = process.env;

// Update with your config settings.

const config: { [key: string]: Knex.Config } = {
	development: {
		client: 'pg',
		connection: {
			database: DATABASE_NAME,
			user: DATABASE_USER,
			password: DATABASE_PASSWORD,
			port: Number(DATABASE_PORT),
			host: DATABASE_HOST
		},
		pool: {
			min: 0,
			max: 7
		},
		migrations: {
			tableName: 'kenyan_charades_api_knex_migrations_dev',
			directory: 'db/migrations',
			extension: 'ts'
		},
		seeds: {
			directory: 'db/seeds',
			extension: 'ts'
		}
	},

	staging: {
		client: 'pg',
		connection: {
			database: DATABASE_NAME,
			user: DATABASE_USER,
			password: DATABASE_PASSWORD,
			port: Number(DATABASE_PORT),
			host: DATABASE_HOST
		},
		pool: {
			min: 0,
			max: 7
		},
		migrations: {
			tableName: 'kenyan_charades_api_knex_migrations_staging'
		}
	},

	production: {
		client: 'pg',
		connection: {
			database: DATABASE_NAME,
			user: DATABASE_USER,
			password: DATABASE_PASSWORD,
			port: Number(DATABASE_PORT),
			host: DATABASE_HOST
		},
		pool: {
			min: 0,
			max: 7
		},
		migrations: {
			tableName: 'kenyan_charades_api_knex_migrations_prod'
		}
	}

};

module.exports = config;
