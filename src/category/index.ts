import {CategoryRepository} from './repository';
import {Knex} from 'knex';
import {CategoryService} from './service';
import {CategoryController} from './controller';
import {BaseModule} from '../model/base';

export class CategoryModule extends BaseModule {

	controller: CategoryController;
	private service: CategoryService;
	private categoryRepository: CategoryRepository;

	init(knexClient: Knex): void {
		this.categoryRepository = new CategoryRepository(knexClient);
		this.service = new CategoryService(this.categoryRepository);
		this.controller = new CategoryController(this.service);
	}
}
