import {Router} from 'express';
import {CategoryService} from './service';
import {BaseController} from '../../model/base';
import {Request} from 'express';
import {CategoryParams} from '../../model/category';
import {CardTemplateController} from './card-template/controller';
import {AccessControlService} from '../../access-control/service';
import {validateRequestBody} from '../../middleware';
import {categoryParamsRequestBodySchema} from './category-params-request-body-schema';

export class CategoryController extends BaseController {
	readonly baseRoute = '/categories';
	readonly router: Router = Router({mergeParams: true});

	constructor(
		protected readonly service: CategoryService,
		protected readonly accessControlService: AccessControlService,
		protected readonly cardTemplateController: CardTemplateController
	) {
		super();

		this.initRoutes();
	}

	protected initRoutes(): void {
		this.router.post('/',
			validateRequestBody(categoryParamsRequestBodySchema),
			async (req: Request<null, null, CategoryParams>, res, next): Promise<void> => {
				try {
					await this.service.createCategory(req.body);
					res.sendStatus(201);
				} catch (err) {
					next(err);
				}
			});

		this.router.use(this.cardTemplateController.baseRoute, this.cardTemplateController.router);
	}
}
