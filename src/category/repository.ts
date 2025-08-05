import {Knex} from 'knex';
import {BaseRepository} from '../model/base';
import {Category} from '@cheza-cheza/common/model';

export class CategoryRepository extends BaseRepository {

	constructor(knexClient: Knex) {
		super(knexClient, 'categories');
	}

	findCategories(): Promise<ReadonlyArray<Category>> {
		return this.knexClient(this.tableName)
			.where('deletedAt', null)
			.not.returning(['deletedAt'])
			.then((data) => data ?? []);
	}
}
