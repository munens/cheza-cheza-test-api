import {config} from 'dotenv';

// modules:
import {HealthModule} from './health';
import {AdminModule} from './admin';
import {CategoryModule} from './category';
import {UserModule} from './user';
import {GameTypeModule} from './game-type';

config();

const {
	PORT,
	DATABASE_NAME,
	DATABASE_USER,
	DATABASE_PASSWORD,
	DATABASE_HOST,
	DATABASE_PORT,
} = process.env;

import {Application} from './app';
import {DatabaseConfig} from './database-config';

const modules = [
	new HealthModule(),
	new AdminModule(),
	new UserModule(),
	new CategoryModule(),
	new GameTypeModule()
];

const databaseConfig: DatabaseConfig = {
	name: DATABASE_NAME,
	user: DATABASE_USER,
	password: DATABASE_PASSWORD,
	host: DATABASE_HOST,
	port: Number(DATABASE_PORT),
};

const app = new Application(
	PORT,
	modules,
	databaseConfig
);

app.init();
