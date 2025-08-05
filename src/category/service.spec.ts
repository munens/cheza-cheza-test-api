import {CategoryRepository} from './repository';
import {CategoryService} from './service';
import {Knex} from 'knex';
import {Category} from '@cheza-cheza/common/model';

describe('CategoryService', () => {

	const mockKnexClient = (() => ({
		queryBuilder: jest.fn()
	})) as unknown as Knex;

	const categories: ReadonlyArray<Category> = [
		{
			id: 1,
			name: 'Test Category',
			description: 'test category for testing purposes',
			callout: 'callout',
			createdAt: new Date(),
		}
	];
	const repository = new CategoryRepository(mockKnexClient);
	const service = new CategoryService(repository);

	afterEach(() => {
		jest.resetAllMocks();
	});

	describe('getCategories', () => {

		it('should return some categories', async () => {
			repository.findCategories = jest.fn().mockResolvedValue(categories);

			expect(await service.getCategories()).toEqual(categories);
			expect(repository.findCategories).toHaveBeenCalledTimes(1);
		});
	});
});
