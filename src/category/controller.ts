import {Router} from 'express';
import {CategoryService} from './service';
import {BaseController} from '../model/base';

export class CategoryController extends BaseController {
	readonly baseRoute = 'categories';
	readonly router: Router = Router({mergeParams: true});

	constructor(protected readonly service: CategoryService) {
		super();

		this.initRoutes();
	}

	protected initRoutes(): void {

		this.router.get('/', async (_, res, next): Promise<void> => {
			try {
				const categories = await this.service.getCategories();
				res.status(200).send(categories);
			} catch (err) {
				next(err);
			}
		});
	}
}
