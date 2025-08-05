import {Router} from 'express';
import {GameService} from './service';
import {BaseController} from '../../model/base';
import {Request} from 'express';

export class GameController extends BaseController {
	readonly baseRoute = '/:gameTypeId/categories/:categoryId/games';
	readonly router: Router = Router({mergeParams: true});

	constructor(protected readonly service: GameService) {
		super();

		this.initRoutes();
	}

	protected initRoutes(): void {

		this.router.post('/', async (req: Request<{gameTypeId: string; categoryId: string;}>, res, next) => {
			try {
				const {gameTypeId, categoryId} = req.params;
				const game = await this.service.createGame(Number(gameTypeId), Number(categoryId));

				res.status(200).send(game);
			} catch (err) {
				next(err);
			}
		});

		this.router.get(
			'/:gameId/score',
			async (req: Request<{gameTypeId: string; categoryId: string; gameId: string; }>, res, next) => {
				try {
					const {gameTypeId, categoryId, gameId} = req.params;
					const gameScore = await this.service.getGameScore(Number(gameTypeId), Number(categoryId), Number(gameId));

					res.status(200).send(gameScore);
				} catch (err) {
					next(err);
				}
			});

		this.router.put(
			'/:gameId/cards/:cardId',
			async (req: Request<{gameTypeId: string; categoryId: string; gameId: string; cardId: string}, null, {score: 1 | 0; }>, res, next) => {
				try {
					const {gameTypeId, categoryId, gameId, cardId} = req.params;
					await this.service.updateGameScore(Number(gameTypeId), Number(categoryId), Number(gameId), Number(cardId), req.body.score);

					res.sendStatus(201);
				} catch (err) {
					next(err);
				}
			});
	}
}
