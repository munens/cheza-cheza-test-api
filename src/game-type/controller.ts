import {Router} from 'express';
import {GameTypeService} from './service';
import {BaseController} from '../model/base';
import {GameController} from './game/controller';

export class GameTypeController extends BaseController {
	readonly baseRoute = 'game-types';
	readonly router: Router = Router({mergeParams: true});

	constructor(
		protected readonly service: GameTypeService,
		protected readonly gameController: GameController
	) {
		super();

		this.initRoutes();
	}

	protected initRoutes(): void {

		this.router.get('/', async (_, res, next) => {
			try {
				const gameTypes = await this.service.getGameTypes();
				res.status(200).send(gameTypes);
			} catch (err) {
				next(err);
			}
		});

		this.router.use(this.gameController.baseRoute, this.gameController.router);
	}
}
