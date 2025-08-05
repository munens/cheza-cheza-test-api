import {Knex} from 'knex';
import {BaseRepository} from '../../model/base';
import {CategoryParams} from '../../model/category';
import {Category} from '@cheza-cheza/common/model';

export class CategoryRepository extends BaseRepository {

	constructor(knexClient: Knex) {
		super(knexClient, 'categories');
	}

	findCategories(): Promise<ReadonlyArray<Category>> {
		return this.knexClient(this.tableName)
			.where('deletedAt', null)
			.not.returning(['deletedAt'])
			.then((data) => {
				console.log(data)
				return data ?? []
			});
	}

	insertCategory(categoryParams: CategoryParams): Promise<ReadonlyArray<{ id: number; }>> {
		console.log(categoryParams)
		return this.knexClient(this.tableName)
			.insert(categoryParams, ['id'])
			.then();
	}
}
