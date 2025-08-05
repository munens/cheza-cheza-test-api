import {AdminRepository} from './repository';
import {BaseModule} from '../model/base';
import {Knex} from 'knex';
import {AdminService} from './service';
import {AdminController} from './controller';
import {CategoryModule} from './category';
import {AccessControlModule} from '../access-control';

export class AdminModule extends BaseModule {
	controller: AdminController;
	private service: AdminService;
	private repository: AdminRepository;

	private accessControlModule: AccessControlModule;
	private categoryModule: CategoryModule;

	init(knexClient: Knex): void {
		this.repository = new AdminRepository(knexClient);
		this.service = new AdminService(this.repository);

		this.accessControlModule = new AccessControlModule();
		this.accessControlModule.init(knexClient);

		this.categoryModule = new CategoryModule();
		this.categoryModule.init(knexClient);

		this.controller = new AdminController(
			this.service,
			this.accessControlModule.service,
			this.categoryModule.controller
		);
	}
}
