import {GameTypeRepository} from './repository';
import {BaseModule} from '../model/base';
import {Knex} from 'knex';
import {GameTypeService} from './service';
import {GameTypeController} from './controller';
import {GameModule} from './game';

export class GameTypeModule extends BaseModule {

	controller: GameTypeController;
	private service: GameTypeService;
	private gameTypeRepository: GameTypeRepository;
	private gameModule: GameModule;

	init(knexClient: Knex): void {
		this.gameTypeRepository = new GameTypeRepository(knexClient);
		this.service = new GameTypeService(this.gameTypeRepository);

		this.gameModule = new GameModule();
		this.gameModule.init(knexClient);

		this.controller = new GameTypeController(this.service, this.gameModule.controller);
	}
}
