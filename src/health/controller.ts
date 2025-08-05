import {Router} from 'express';
import {BaseController} from '../model/base';
import {HealthService} from './service';

export class HealthController extends BaseController {
	readonly baseRoute = 'health';
	readonly router: Router = Router({mergeParams: true});

	constructor(protected readonly service: HealthService) {
		super();

		this.initRoutes();
	}

	protected initRoutes(): void {

		this.router.get('/', async (_, res, next) => {
			try {
				this.service.performHealthCheck();
				res.sendStatus(200);
			} catch (err) {
				next(err);
			}
		});
	}
}
