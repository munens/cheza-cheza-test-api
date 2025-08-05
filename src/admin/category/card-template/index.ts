import {CardTemplateRepository} from './repository';
import {BaseModule} from '../../../model/base';
import {Knex} from 'knex';
import {CardTemplateService} from './service';
import {CardTemplateController} from './controller';
import {AccessControlModule} from '../../../access-control';

export class CardTemplateModule extends BaseModule {

	controller: CardTemplateController;
	private service: CardTemplateService;
	private cardTemplateRepository: CardTemplateRepository;

	private accessControlModule: AccessControlModule;

	init(knexClient: Knex): void {
		this.cardTemplateRepository = new CardTemplateRepository(knexClient);
		this.service = new CardTemplateService(this.cardTemplateRepository);

		this.accessControlModule = new AccessControlModule();
		this.accessControlModule.init(knexClient);

		this.controller = new CardTemplateController(this.service, this.accessControlModule.service);
	}
}
