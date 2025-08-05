import {Request, Response, NextFunction, RequestHandler} from 'express';
import Joi from 'joi';
import {BadRequestError} from '../../model/error';

export function validateRequestBody(schema: Joi.ObjectSchema): RequestHandler {
	return async function (req: Request, _: Response, next: NextFunction): Promise<void> {
		try {
			await schema.validateAsync(req.body);
		} catch (err) {
			return next(new BadRequestError('invalid request body', err));
		}

		next();
	};
}