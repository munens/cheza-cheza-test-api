import {GameRepository} from './repository';
import {GameService} from './service';
import {Knex} from 'knex';
import {BadRequestError} from '../../model/error';
import {cards, cardTemplateCategories, cardTemplates} from './test-data';

describe('GameTypeService', () => {

	const mockKnexClient = (() => ({
		queryBuilder: jest.fn()
	})) as unknown as Knex;

	const repository = new GameRepository(mockKnexClient);
	const service = new GameService(repository);

	afterEach(() => {
		jest.resetAllMocks();
	});

	describe('createGame', () => {

		describe('when the wrong arguments are passed in to createGame', () => {

			it('should throw a BadRequestError if the gameTypeId cannot be found', async () => {

				repository.findGameTypeById = jest.fn().mockResolvedValue(null);

				try {
					await service.createGame(123, 456);
				} catch (err) {
					expect(err).toEqual(new BadRequestError('invalid gameType'));
				}

				expect(repository.findGameTypeById).toHaveBeenNthCalledWith(1, 123);
			});

			it('should throw a BadRequestError if the categoryId cannot be found', async () => {

				repository.findGameTypeById = jest.fn().mockResolvedValue({});
				repository.findCategoryById = jest.fn().mockResolvedValue(null);

				try {
					await service.createGame(123, 456);
				} catch (err) {
					expect(err).toEqual(new BadRequestError('invalid category'));
				}

				expect(repository.findCategoryById).toHaveBeenNthCalledWith(1, 456);
			});
		});

		describe('when the correct arguments are passed in to createGame', () => {

			it('should create a game using the arguments passed into createGame', async () => {

				repository.findGameTypeById = jest.fn().mockResolvedValue({});
				repository.findCategoryById = jest.fn().mockResolvedValue({});
				repository.insertGame = jest.fn().mockResolvedValue([1]);
				repository.findGameById = jest.fn().mockResolvedValue({createdAt: new Date()});
				repository.findCardTemplateCategoriesByCategoryId = jest.fn().mockResolvedValue([]);
				repository.findActiveCardTemplatesByIds = jest.fn().mockResolvedValue([]);
				repository.insertCards = jest.fn().mockResolvedValue([]);
				repository.findCardsByIds = jest.fn().mockResolvedValue([]);
				repository.insertCardCategories = jest.fn().mockResolvedValue([]);
				repository.insertCardScores = jest.fn().mockResolvedValue([]);

				await service.createGame(123, 456);

				expect(repository.insertGame).toHaveBeenNthCalledWith(1, 123, 456);
			});

		});

		describe('when a game has been created', () => {
			it('should create cards from card templates', async () => {

				repository.findGameTypeById = jest.fn().mockResolvedValue({});
				repository.findCategoryById = jest.fn().mockResolvedValue({});
				repository.insertGame = jest.fn().mockResolvedValue([{id: 1}]);
				repository.findGameById = jest.fn().mockResolvedValue({createdAt: new Date()});
				repository.findCardTemplateCategoriesByCategoryId = jest.fn().mockResolvedValue(cardTemplateCategories);
				repository.findActiveCardTemplatesByIds = jest.fn().mockResolvedValue(cardTemplates);
				repository.insertCards = jest.fn().mockResolvedValue([1, 2]);
				repository.findCardsByIds = jest.fn().mockResolvedValue([]);
				repository.insertCardCategories = jest.fn().mockResolvedValue([]);
				repository.insertCardScores = jest.fn().mockResolvedValue([]);

				await service.createGame(123, 456);

				const cardParams = cardTemplates.map(({id: cardTemplateId}) => ({
					cardTemplateId,
					gameId: 1
				}));
				expect(repository.insertCards).toHaveBeenNthCalledWith(1, cardParams);
			});

			it('should create card categories from newly created cards', async () => {

				repository.findGameTypeById = jest.fn().mockResolvedValue({});
				repository.findCategoryById = jest.fn().mockResolvedValue({});
				repository.insertGame = jest.fn().mockResolvedValue([{id: 1}]);
				repository.findGameById = jest.fn().mockResolvedValue({createdAt: new Date()});
				repository.findCardTemplateCategoriesByCategoryId = jest.fn().mockResolvedValue(cardTemplateCategories);
				repository.findActiveCardTemplatesByIds = jest.fn().mockResolvedValue(cardTemplates);
				repository.insertCards = jest.fn().mockResolvedValue([1, 2]);
				repository.findCardsByIds = jest.fn().mockResolvedValue(cards);
				repository.insertCardCategories = jest.fn().mockResolvedValue([1, 2]);
				repository.insertCardScores = jest.fn().mockResolvedValue([]);

				await service.createGame(123, 456);

				const cardCategoryParams = cards.map(({id: cardId}) => ({
					cardId,
					categoryId: 456
				}));
				expect(repository.insertCardCategories).toHaveBeenNthCalledWith(1, cardCategoryParams);
			});

			it('should create card scores from newly created cards', async () => {

				repository.findGameTypeById = jest.fn().mockResolvedValue({});
				repository.findCategoryById = jest.fn().mockResolvedValue({});
				repository.insertGame = jest.fn().mockResolvedValue([{id: 1}]);
				repository.findGameById = jest.fn().mockResolvedValue({createdAt: new Date()});
				repository.findCardTemplateCategoriesByCategoryId = jest.fn().mockResolvedValue(cardTemplateCategories);
				repository.findActiveCardTemplatesByIds = jest.fn().mockResolvedValue(cardTemplates);
				repository.insertCards = jest.fn().mockResolvedValue([1, 2]);
				repository.findCardsByIds = jest.fn().mockResolvedValue(cards);
				repository.insertCardCategories = jest.fn().mockResolvedValue([1, 2]);
				repository.insertCardScores = jest.fn().mockResolvedValue([1, 2]);

				await service.createGame(123, 456);

				const cardScoreParams = cards.map(({id: cardId}) => ({
					cardId,
					gameId: 1
				}));

				expect(repository.insertCardScores).toHaveBeenNthCalledWith(1, cardScoreParams);
			});

			it('should return cardGameDto from newly created cards', async () => {

				const createdAt = new Date();
				repository.findGameTypeById = jest.fn().mockResolvedValue({
					id: 123,
					name: 'abc',
					gameLength: 20,
					questionCount: 20
				});
				repository.findCategoryById = jest.fn().mockResolvedValue({id: 456, name: 'abc'});
				repository.insertGame = jest.fn().mockResolvedValue([{id: 1}]);
				repository.findGameById = jest.fn().mockResolvedValue({id: 1, createdAt});
				repository.findCardTemplateCategoriesByCategoryId = jest.fn().mockResolvedValue(cardTemplateCategories);
				repository.findActiveCardTemplatesByIds = jest.fn().mockResolvedValue(cardTemplates);
				repository.insertCards = jest.fn().mockResolvedValue([1, 2]);
				repository.findCardsByIds = jest.fn().mockResolvedValue(cards);
				repository.insertCardCategories = jest.fn().mockResolvedValue([1, 2]);
				repository.insertCardScores = jest.fn().mockResolvedValue([1, 2]);

				const cardPrompts = await service.createGame(123, 456);

				expect(cardPrompts).toEqual({
					gameTypeId: 123,
					gameId: 1,
					gameTypeName: 'abc',
					gameLength: 20,
					questionCount: 20,
					categoryId: 456,
					categoryName: 'abc',
					prompts: [
						{
							cardId: 1,
							prompt: cardTemplates[0].prompt,
							createdAt: cards[0].createdAt
						},
						{
							cardId: 2,
							prompt: cardTemplates[1].prompt,
							createdAt: cards[1].createdAt
						}
					],
					createdAt
				});
			});
		});
	});

	describe('getGameScore', () => {
		it('should throw an error if the gameType does not exist', async () => {
			repository.findGameTypeById = jest.fn().mockResolvedValue(null);

			try {
				await service.getGameScore(123, 456, 1);
			} catch (err) {
				expect(err).toEqual(new BadRequestError('invalid gameType'));
			}
		});

		it('should throw an error if the category does not exist', async () => {
			repository.findGameTypeById = jest.fn().mockResolvedValue({});
			repository.findCategoryById = jest.fn().mockResolvedValue(null);

			try {
				await service.getGameScore(123, 456, 1);
			} catch (err) {
				expect(err).toEqual(new BadRequestError('invalid category'));
			}
		});

		it('should throw an error if the game does not exist', async () => {
			repository.findGameTypeById = jest.fn().mockResolvedValue({});
			repository.findCategoryById = jest.fn().mockResolvedValue({});
			repository.findGameById = jest.fn().mockResolvedValue(null);

			try {
				await service.getGameScore(123, 456, 1);
			} catch (err) {
				expect(err).toEqual(new BadRequestError('invalid game'));
			}
		});

		describe('when gameType, category and game can be retrieved', () => {
			it('should return a GameScoreDto', async () => {
				repository.findGameTypeById = jest.fn().mockResolvedValue({id: 2, name: 'abc', gameLength: 20, questionCount: 20});
				repository.findCategoryById = jest.fn().mockResolvedValue({id: 1, name: 'abc'});
				repository.findGameById = jest.fn().mockResolvedValue({id: 2, score: 20, createdAt: new Date(0, 0, 0)});

				const gameScore = await service.getGameScore(123, 456, 1);

				expect(gameScore).toEqual({
					gameTypeId: 2,
					gameId: 2,
					gameTypeName: 'abc',
					gameLength: 20,
					questionCount: 20,
					categoryId: 1,
					categoryName: 'abc',
					gameScore: 20,
					createdAt: new Date(0, 0, 0)
				});
			});
		});
	});

	describe('updateGameScore', () => {
		it('should throw an error if the gameType does not exist', async () => {
			repository.findGameTypeById = jest.fn().mockResolvedValue(null);

			try {
				await service.updateGameScore(123, 456, 1, 1, 0);
			} catch (err) {
				expect(err).toEqual(new BadRequestError('invalid gameType'));
			}
		});

		it('should throw an error if the category does not exist', async () => {
			repository.findGameTypeById = jest.fn().mockResolvedValue({});
			repository.findCategoryById = jest.fn().mockResolvedValue(null);

			try {
				await service.updateGameScore(123, 456, 1, 1, 0);
			} catch (err) {
				expect(err).toEqual(new BadRequestError('invalid category'));
			}
		});

		it('should throw an error if the game does not exist', async () => {
			repository.findGameTypeById = jest.fn().mockResolvedValue({});
			repository.findCategoryById = jest.fn().mockResolvedValue({});
			repository.findGameById = jest.fn().mockResolvedValue(null);

			try {
				await service.updateGameScore(123, 456, 1, 1, 0);
			} catch (err) {
				expect(err).toEqual(new BadRequestError('invalid game'));
			}
		});

		it('should throw an error if the card does not exist', async () => {
			repository.findGameTypeById = jest.fn().mockResolvedValue({});
			repository.findCategoryById = jest.fn().mockResolvedValue({});
			repository.findGameById = jest.fn().mockResolvedValue({});
			repository.findCardById = jest.fn().mockResolvedValue(null);

			try {
				await service.updateGameScore(123, 456, 1, 1, 0);
			} catch (err) {
				expect(err).toEqual(new BadRequestError('invalid card'));
			}
		});

		describe('when all arguments are valid', () => {
			it('should update a card with the score', async () => {
				repository.findGameTypeById = jest.fn().mockResolvedValue({});
				repository.findCategoryById = jest.fn().mockResolvedValue({});
				repository.findGameById = jest.fn().mockResolvedValue({});
				repository.findCardById = jest.fn().mockResolvedValue({id: 4});
				repository.updateCardScoreByCardId = jest.fn().mockResolvedValue({id: 4});
				repository.findCardScoresByGameId = jest.fn().mockResolvedValue([]);
				repository.updateGameScore = jest.fn().mockResolvedValue({id: 5});

				await service.updateGameScore(123, 456, 1, 1, 1);

				expect(repository.updateCardScoreByCardId).toHaveBeenCalledWith(4, 1);
			});

			it('should update a game with the total score', async () => {
				repository.findGameTypeById = jest.fn().mockResolvedValue({});
				repository.findCategoryById = jest.fn().mockResolvedValue({});
				repository.findGameById = jest.fn().mockResolvedValue({id: 2});
				repository.findCardById = jest.fn().mockResolvedValue({id: 4});
				repository.updateCardScoreByCardId = jest.fn().mockResolvedValue({id: 4});
				repository.findCardScoresByGameId = jest.fn().mockResolvedValue([{score: 1}, {score: 0}, {score: 1}, {score: 1}]);
				repository.updateGameScore = jest.fn().mockResolvedValue({id: 5});

				await service.updateGameScore(123, 456, 1, 1, 1);

				expect(repository.updateGameScore).toHaveBeenCalledWith(2, 3);
			});
		});
	});
});