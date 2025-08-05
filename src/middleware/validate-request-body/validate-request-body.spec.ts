import Joi from 'joi';
import {validateRequestBody} from './validate-request-body';
import {Request, Response} from 'express';
import {BadRequestError} from '../../model/error';

describe('validateRequestBody', () => {

	let schema: Joi.ObjectSchema;
	beforeEach(() => {
		schema = Joi.object({
			prop1: Joi.string().required(),
			prop2: Joi.string().required()
		});
	});

	describe('when the request body does not meet the schema requirements', () => {
		it('should call the next function with an error', async () => {
			const requestHandler = validateRequestBody(schema);
			const nextFn = jest.fn();

			const request = {
				body: {}
			} as unknown as Request;

			await requestHandler(request, {} as Response, nextFn);

			expect(nextFn).toHaveBeenCalledWith(new BadRequestError('invalid request body'));
		});
	});

	describe('when the request body does meet the schema requirements', () => {
		it('should call the next function with undefined', async () => {
			const requestHandler = validateRequestBody(schema);
			const nextFn = jest.fn();

			const request = {
				body: {
					prop1: 'hello',
					prop2: 'hello'
				}
			} as unknown as Request;

			await requestHandler(request, {} as Response, nextFn);

			expect(nextFn).toHaveBeenCalled();
		});
	});
});