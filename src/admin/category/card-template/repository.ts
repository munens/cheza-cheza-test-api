import {Knex} from 'knex';
import {BaseRepository} from '../../../model/base';
import {Category} from '@cheza-cheza/common/model';
import {CardTemplate, CardTemplateParams} from '../../../model/card-template';

export class CardTemplateRepository extends BaseRepository {

	constructor(knexClient: Knex) {
		super(knexClient, 'card_templates');
	}

	findByCategoryId(categoryId: number): Promise<ReadonlyArray<CardTemplate>> {
		return this.knexClient(this.tableName)
			.join('card_templates_categories', 'card_templates.id', 'card_templates_categories.cardTemplateId')
			.where('card_templates_categories.categoryId', categoryId)
			.where('card_templates.deletedAt', null)
			.not.returning([
				'card_templates.deletedAt',
				'card_templates_categories.*'
			])
			.then((data) => data);
	}

	findCategoryById(categoryId: number): Promise<ReadonlyArray<Category>> {
		return this.knexClient('categories')
			.where('id', categoryId)
			.where('deletedAt', null)
			.not.returning(['deletedAt'])
			.then(([data]) => data);
	}

	insertCardTemplate(cardTemplateParams: CardTemplateParams): Promise<ReadonlyArray<{ id: number; }>> {
		return this.knexClient(this.tableName)
			.insert(cardTemplateParams, ['id'])
			.then();
	}

	insertCardTemplateCategory(categoryId: number, cardTemplateId: number): Promise<ReadonlyArray<{ id: number; }>> {
		return this.knexClient('card_templates_categories')
			.insert({
				categoryId,
				cardTemplateId
			}, ['id'])
			.then();
	}
}
