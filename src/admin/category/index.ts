import {CategoryRepository} from './repository';
import {BaseModule} from '../../model/base';
import {Knex} from 'knex';
import {CategoryService} from './service';
import {CategoryController} from './controller';
import {CardTemplateModule} from './card-template';
import {AccessControlModule} from '../../access-control';

export class CategoryModule extends BaseModule {

	controller: CategoryController;
	private service: CategoryService;
	private categoryRepository: CategoryRepository;

	private accessControlModule: AccessControlModule;
	private cardTemplateModule: CardTemplateModule;

	init(knexClient: Knex): void {
		this.categoryRepository = new CategoryRepository(knexClient);
		this.service = new CategoryService(this.categoryRepository);

		this.accessControlModule = new AccessControlModule();
		this.accessControlModule.init(knexClient);

		this.cardTemplateModule = new CardTemplateModule();
		this.cardTemplateModule.init(knexClient);

		this.controller = new CategoryController(
			this.service,
			this.accessControlModule.service,
			this.cardTemplateModule.controller
		);
	}
}
