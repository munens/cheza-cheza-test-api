import {GameRepository} from './repository';
import {BaseModule} from '../../model/base';
import {Knex} from 'knex';
import {GameService} from './service';
import {GameController} from './controller';

export class GameModule extends BaseModule {

	controller: GameController;
	private service: GameService;
	private gameRepository: GameRepository;

	init(knexClient: Knex): void {
		this.gameRepository = new GameRepository(knexClient);
		this.service = new GameService(this.gameRepository);
		this.controller = new GameController(this.service);
	}
}
