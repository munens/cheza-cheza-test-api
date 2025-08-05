import {Router} from 'express';
import {BaseController} from '../model/base';
import {AdminService} from './service';
import {CategoryController} from './category/controller';
import {AccessControlService} from '../access-control/service';
import {validateRequestBody} from '../middleware';
import {loginRequestBodySchema} from './login-request-body';

export class AdminController extends BaseController {
	readonly baseRoute = 'admin';
	readonly router: Router = Router({mergeParams: true});

	constructor(
		protected readonly service: AdminService,
		protected readonly accessControlService: AccessControlService,
		protected readonly categoryController: CategoryController
	) {
		super();

		this.initRoutes();
	}

	protected initRoutes(): void {

		this.router.post('/login',
			validateRequestBody(loginRequestBodySchema),
			async ({body: {email, password}}, res, next) => {
				try {
					const authUser = await this.service.authenticateUser({
						email,
						password
					});
					res.status(200).send(authUser);
				} catch (err) {
					next(err);
				}
			});

		this.router.use(this.categoryController.baseRoute, this.categoryController.router);
	}
}
