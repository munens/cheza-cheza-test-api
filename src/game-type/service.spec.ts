import {GameTypeRepository} from './repository';
import {GameTypeService} from './service';
import {Knex} from 'knex';
import {GameType} from '../model/game-type';

describe('GameTypeService', () => {

	const mockKnexClient = (() => ({
		queryBuilder: jest.fn()
	})) as unknown as Knex;

	const gameTypes: ReadonlyArray<GameType> = [
		{
			id: 1,
			name: '1v1',
			gameLength: 60000,
			questionCount: 20,
			createdAt: new Date()
		}
	];
	const repository = new GameTypeRepository(mockKnexClient);
	const service = new GameTypeService(repository);

	afterEach(() => {
		jest.resetAllMocks();
	});

	describe('getGameTypes', () => {

		it('should return some game types', async () => {
			repository.find = jest.fn().mockResolvedValue(gameTypes);

			expect(await service.getGameTypes()).toEqual(gameTypes);
			expect(repository.find).toHaveBeenCalledTimes(1);
		});
	});

});
