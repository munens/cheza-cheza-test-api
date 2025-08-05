import {Knex} from 'knex';
import {BaseRepository} from '../model/base';
import {User} from '../model/user';

export class AdminRepository extends BaseRepository {

	constructor(knexClient: Knex) {
		super(knexClient);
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
}
