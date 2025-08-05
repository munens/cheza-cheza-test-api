import {Knex} from 'knex';
import {BaseRepository} from '../model/base';
import {AuthParams, User} from '../model/user';

export class UserRepository extends BaseRepository {

	constructor(knexClient: Knex) {
		super(knexClient, 'users');
	}

	findByEmail(email: string): Promise<User> {
		return this.knexClient(this.tableName)
			.where('email', email)
			.andWhere('deletedAt', null)
			.returning(['id', 'email', 'createdAt'])
			.then(([data]) => data);
	}

	findByEmailAndReturnPassword(email: string): Promise<User & {password: string}> {
		return this.knexClient(this.tableName)
			.where('email', email)
			.andWhere('deletedAt', null)
			.returning('*')
			.then(([data]) => data);
	}

	insertUser({ email, password }: AuthParams): Promise<void> {
		return this.knexClient(this.tableName).insert([{
			email,
			password
		}])
			.then();
	}
}
