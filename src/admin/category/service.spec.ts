import {CategoryRepository} from './repository';
import {CategoryService} from './service';
import {Knex} from 'knex';
import {BadRequestError, ConflictError} from '../../model/error';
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

	describe('createCategory', () => {

		describe('when at least one category param value is of invalid length', () => {
			it('should return a BadRequestError', async () => {
				try {
					await service.createCategory({name: 'hello', description: 'hello', callout: 'h'});
				} catch (err) {
					expect(err).toBeInstanceOf(BadRequestError);
				}
			});
		});

		describe('When a category with name already exists', () => {
			it('should return a conflict error', async () => {
				try {
					repository.findCategories = jest.fn().mockResolvedValue(categories);
					await service.createCategory({name: 'Test Category', description: 'hello', callout: 'hello'});
				} catch (err) {
					expect(err).toBeInstanceOf(ConflictError);
				}
			});
		});

		describe('When a category with name does not already exist and category params are valid', () => {
			it('should create a new category', async () => {
				repository.findCategories = jest.fn().mockResolvedValue(categories);
				repository.insertCategory = jest.fn().mockResolvedValue({id: 1});
				const category = {name: 'New category', description: 'hello', callout: 'hello'};
				await service.createCategory(category);

				expect(repository.insertCategory).toHaveBeenNthCalledWith(1, category);

			});
		});
	});

});
