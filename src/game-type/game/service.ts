import {BaseService} from '../../model/base';
import {GameRepository} from './repository';
import {BadRequestError} from '../../model/error';
import {Card} from '../../model/card';
import _ from 'lodash';
import {CardTemplate} from '../../model/card-template';
import {CardPrompt, Category, GameDto} from '@cheza-cheza/common/model';
import {GameType} from '../../model/game-type';
import {Game} from '../../model/game';
import {GameScoreDto} from '../../model/game-score-dto';

export class GameService extends BaseService {

	constructor(protected readonly repository: GameRepository) {
		super(repository);
	}

	async createGame(gameTypeId: number, categoryId: number): Promise<GameDto> {
		const gameType = await this.repository.findGameTypeById(gameTypeId);
		if (!gameType) {
			throw new BadRequestError('invalid gameType');
		}

		const category = await this.repository.findCategoryById(categoryId);
		if (!category) {
			throw new BadRequestError('invalid category');
		}

		const [{id: gameId}] = await this.repository.insertGame(gameTypeId, categoryId);
		const game = await this.repository.findGameById(gameId);
		const cardTemplates = await this.getRandomActiveCardTemplates(categoryId, gameType.questionCount);
		const cards = await this.createCardsFromCardTemplates(cardTemplates, gameId);

		const cardIds = cards.map(({id}) => id);
		await this.createCardCategoryPerCard(cardIds, categoryId);
		await this.createCardScoresPerCard(cardIds, gameId);

		const prompts =  this.createCardPromptsFromCardsAndCardTemplates(cards, cardTemplates);

		return this.createGameDto(gameType, game, category, prompts);
	}

	async getGameScore(
		gameTypeId: number,
		categoryId: number,
		gameId: number,
	): Promise<GameScoreDto> {
		const gameType = await this.repository.findGameTypeById(gameTypeId);
		if (!gameType) {
			throw new BadRequestError('invalid gameType');
		}

		const category = await this.repository.findCategoryById(categoryId);
		if (!category) {
			throw new BadRequestError('invalid category');
		}

		const game = await this.repository.findGameById(gameId);
		if (!game) {
			throw new BadRequestError('invalid game');
		}

		return {
			gameTypeId: gameType.id,
			gameId: game.id,
			gameTypeName: gameType.name,
			gameLength: gameType.gameLength,
			questionCount: gameType.questionCount,
			categoryId: category.id,
			categoryName: category.name,
			gameScore: game.score,
			createdAt: game.createdAt
		};
	}

	async updateGameScore(
		gameTypeId: number,
		categoryId: number,
		gameId: number,
		cardId: number,
		score: 1 | 0
	): Promise<void> {
		const gameType = await this.repository.findGameTypeById(gameTypeId);
		if (!gameType) {
			throw new BadRequestError('invalid gameType');
		}

		const category = await this.repository.findCategoryById(categoryId);
		if (!category) {
			throw new BadRequestError('invalid category');
		}

		const game = await this.repository.findGameById(gameId);
		if (!game) {
			throw new BadRequestError('invalid game');
		}

		const card = await this.repository.findCardById(cardId);
		if (!card) {
			throw new BadRequestError('invalid card');
		}

		if (![1, 0].includes(score)) {
			throw new BadRequestError('invalid score');
		}

		await this.repository.updateCardScoreByCardId(card.id, score);

		const cardScores = await this.repository.findCardScoresByGameId(game.id);
		const gameScore = cardScores.reduce((total, cardScore) => total + cardScore.score || 0, 0);

		await this.repository.updateGameScore(game.id, gameScore);
	}

	private async getRandomActiveCardTemplates(
		categoryId: number,
		questionCount: number
	): Promise<ReadonlyArray<CardTemplate>> {
		const cardTemplateCategories = await this.repository.findCardTemplateCategoriesByCategoryId(categoryId);
		const cardTemplateIds = cardTemplateCategories.map(({cardTemplateId}) => cardTemplateId);
		const randomCardTemplateIds = _.sampleSize(cardTemplateIds, questionCount);

		return this.repository.findActiveCardTemplatesByIds(randomCardTemplateIds);
	}

	private async createCardsFromCardTemplates(cardTemplates: ReadonlyArray<CardTemplate>, gameId: number): Promise<ReadonlyArray<Card>> {
		const cardParams = cardTemplates.map(({id: cardTemplateId}) => ({
			cardTemplateId,
			gameId
		}));
		const cardIds = await this.repository.insertCards(cardParams);

		return this.repository.findCardsByIds(cardIds.map(({id}) => id));
	}

	private async createCardCategoryPerCard(cardIds: ReadonlyArray<number>, categoryId: number): Promise<void> {
		const cardCategoryParams = cardIds.map((cardId) => ({
			cardId,
			categoryId
		}));

		await this.repository.insertCardCategories(cardCategoryParams);
	}

	private async createCardScoresPerCard(cardIds: ReadonlyArray<number>, gameId: number): Promise<void> {
		const cardScoreParams = cardIds.map((cardId) => ({
			cardId,
			gameId
		}));

		await this.repository.insertCardScores(cardScoreParams);
	}

	private createCardPromptsFromCardsAndCardTemplates(
		cards: ReadonlyArray<Card>,
		cardTemplates: ReadonlyArray<CardTemplate>
	): ReadonlyArray<CardPrompt> {
		const cardTemplateMap = cardTemplates.reduce((cardTemplateMap, cardTemplate) => ({
			[cardTemplate.id]: cardTemplate,
			...cardTemplateMap
		}), {});

		return cards.map(({id: cardId, cardTemplateId, createdAt}) => {
			const {prompt} = cardTemplateMap[cardTemplateId];
			return {
				cardId,
				prompt,
				createdAt
			};
		});
	}

	private createGameDto(
		gameType: GameType,
		game: Game,
		category: Category,
		cardPrompts: ReadonlyArray<CardPrompt>
	): GameDto {
		return {
			gameTypeId: gameType.id,
			gameId: game.id,
			gameTypeName: gameType.name,
			gameLength: gameType.gameLength,
			questionCount: gameType.questionCount,
			categoryId: category.id,
			categoryName: category.name,
			prompts: cardPrompts,
			createdAt: game.createdAt
		};
	}
}
