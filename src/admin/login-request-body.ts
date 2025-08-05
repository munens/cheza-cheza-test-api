import Joi from 'joi';

export const loginRequestBodySchema = Joi.object({
	email: Joi.string()
		.email()
		.min(2)
		.required(),
	password: Joi.string()
		.min(2)
		.required()
});