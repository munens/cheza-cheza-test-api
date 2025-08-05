import {Knex} from 'knex';
import {BaseRepository} from '../../model/base';
import {GameType} from '../../model/game-type';
import {Category} from '@cheza-cheza/common/model';
import {CardTemplate} from '../../model/card-template';
import {CardTemplateCategory} from '../../model/card-template-category/card-template-category';
import {Card} from '../../model/card';
import {Game} from '../../model/game';
import {CardScore} from '../../model/card-score';

interface CardParam {
	readonly cardTemplateId: number;
	readonly gameId: number;
}

interface CardCategoryParam {
	readonly cardId: number;
	readonly categoryId: number;
}

interface CardScoreParam {
	readonly cardId: number;
	readonly gameId: number;
}

export class GameRepository extends BaseRepository {

	constructor(knexClient: Knex) {
		super(knexClient);
	}

	findGameById(gameId: number): Promise<Game> {
		return this.knexClient('game')
			.where('id', gameId)
			.where('deletedAt', null)
			.not.returning(['deletedAt'])
			.then(([data]) => data);
	}

	findGameTypeById(gameTypeId: number): Promise<GameType> {
		return this.knexClient('game_types')
			.where('id', gameTypeId)
			.where('deletedAt', null)
			.not.returning(['deletedAt'])
			.then(([data]) => data);
	}

	findCategoryById(categoryId: number): Promise<Category> {
		return this.knexClient('categories')
			.where('id', categoryId)
			.where('deletedAt', null)
			.not.returning(['deletedAt'])
			.then(([data]) => data);
	}

	findCardById(cardId: number): Promise<Card> {
		return this.knexClient('cards')
			.where('id', cardId)
			.where('deletedAt', null)
			.not.returning(['deletedAt'])
			.then(([data]) => data);
	}

	findCardsByIds(cardIds: ReadonlyArray<number>): Promise<ReadonlyArray<Card>> {
		return this.knexClient('cards')
			.whereIn('id', cardIds)
			.where('deletedAt', null)
			.not.returning(['deletedAt'])
			.then((data) => data);
	}

	findCardScoresByGameId(gameId: number): Promise<ReadonlyArray<CardScore>> {
		return this.knexClient('card_scores')
			.where('gameId', gameId)
			.where('deletedAt', null)
			.not.returning(['deletedAt'])
			.then((data) => data);
	}

	findActiveCardTemplatesByIds(cardTemplateIds: ReadonlyArray<number>): Promise<ReadonlyArray<CardTemplate>> {
		return this.knexClient('card_templates')
			.whereIn('id', cardTemplateIds)
			.where('isActive', true)
			.where('deletedAt', null)
			.not.returning(['deletedAt'])
			.then((data) => data);
	}

	findCardTemplateCategoriesByCategoryId(categoryId: number): Promise<ReadonlyArray<CardTemplateCategory>> {
		return this.knexClient('card_templates_categories')
			.where('categoryId', categoryId)
			.where('deletedAt', null)
			.not.returning(['deletedAt'])
			.then((data) => data);
	}

	insertGame(gameTypeId: number, categoryId: number): Promise<ReadonlyArray<{ id: number; }>> {
		return this.knexClient('games').insert({
			gameTypeId,
			categoryId
		}, ['id'])
			.then();
	}

	insertCards(cardParams: Array<CardParam>): Promise<ReadonlyArray<{ id: number; }>> {
		return this.knexClient('cards')
			.insert(cardParams, ['id'])
			.then();
	}

	insertCardCategories(cardCategoryParams: Array<CardCategoryParam>): Promise<{ id: number; }> {
		return this.knexClient('card_categories')
			.insert(cardCategoryParams, ['id'])
			.then();
	}

	insertCardScores(cardScoreParams: Array<CardScoreParam>): Promise<{ id: number; }> {
		return this.knexClient('card_scores')
			.insert(cardScoreParams, ['id'])
			.then();
	}

	updateCardScoreByCardId(cardId: number, score: number): Promise<{ id: number; }> {
		return this.knexClient('card_scores')
			.where('cardId', cardId)
			.update({score})
			.then();
	}

	updateGameScore(gameId: number, score: number): Promise<{ id: number; }> {
		return this.knexClient('games')
			.where('id', gameId)
			.update({score})
			.then();
	}
}
