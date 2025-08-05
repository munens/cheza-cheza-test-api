import {Router} from 'express';
import {CardTemplateService} from './service';
import {BaseController} from '../../../model/base';
import {Request} from 'express';
import {CardTemplateParams} from '../../../model/card-template';
import {AccessControlService} from '../../../access-control/service';
import {validateRequestBody} from '../../../middleware';
import {cardTemplateParamsRequestBodySchema} from './card-template-request-body-schema';

export class CardTemplateController extends BaseController {
	readonly baseRoute = '/:categoryId/card-templates';
	readonly router: Router = Router({mergeParams: true});

	constructor(
		protected readonly service: CardTemplateService,
		protected readonly accessControlService: AccessControlService
	) {
		super();

		this.initRoutes();
	}

	protected initRoutes(): void {
		this.router.post('/',
			validateRequestBody(cardTemplateParamsRequestBodySchema),
			async (req: Request<{categoryId: string}, null, CardTemplateParams>, res, next): Promise<void> => {
				try {
					await this.service.createCardTemplate(Number(req.params.categoryId), req.body);
					res.sendStatus(201);
				} catch (err) {
					next(err);
				}
			});
	}
}
