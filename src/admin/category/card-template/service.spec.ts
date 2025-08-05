import {CardTemplateRepository} from './repository';
import {CardTemplateService} from './service';
import {Knex} from 'knex';
import {BadRequestError, ConflictError} from '../../../model/error';

describe('CardTemplateService', () => {

	const mockKnexClient = (() => ({
		queryBuilder: jest.fn()
	})) as unknown as Knex;

	const cardTemplateParams = { prompt: 'abc', isActive: true};

	const repository = new CardTemplateRepository(mockKnexClient);
	const service = new CardTemplateService(repository);

	afterEach(() => {
		jest.resetAllMocks();
	});

	describe('createCardTemplate', () => {
		it('should throw a BadRequestError if category cannot be found', async () => {
			repository.findCategoryById = jest.fn().mockResolvedValue(null);
			try {
				await service.createCardTemplate(1, cardTemplateParams);
			} catch (err) {
				expect(err).toEqual(new BadRequestError('category, 1 is invalid'));
			}
		});

		describe('when category can be found and cardTemplateParams are valid', () => {
			describe('if prompt already exists', () => {
				it('should throw a ConflictError',  async () => {
					repository.findCategoryById = jest.fn().mockResolvedValue({});
					repository.findByCategoryId = jest.fn().mockResolvedValue([{prompt: 'abc'}]);

					try {
						await service.createCardTemplate(1, cardTemplateParams);
					} catch (err) {
						expect(err).toEqual(new ConflictError('card template with prompt, \'abc\' already exists'));
					}
				});
			});

			describe('if prompt does not already exist', () => {
				it('should create a new card template',  async () => {
					repository.findCategoryById = jest.fn().mockResolvedValue({});
					repository.findByCategoryId = jest.fn().mockResolvedValue([{prompt: 'hello'}]);
					repository.insertCardTemplate = jest.fn().mockResolvedValue([{id: 2}]);
					repository.insertCardTemplateCategory = jest.fn();

					await service.createCardTemplate(1, cardTemplateParams);

					expect(repository.insertCardTemplateCategory).toHaveBeenCalledWith(1, 2);
				});

				it('should create a new card template category',  async () => {
					repository.findCategoryById = jest.fn().mockResolvedValue({});
					repository.findByCategoryId = jest.fn().mockResolvedValue([{prompt: 'hello'}]);
					repository.insertCardTemplate = jest.fn().mockResolvedValue([{id: 1}]);
					repository.insertCardTemplateCategory = jest.fn().mockResolvedValue([{id: 1}]);

					const result = await service.createCardTemplate(1, cardTemplateParams);

					expect(result).toBe(undefined);
				});
			});
		});
	});

});
