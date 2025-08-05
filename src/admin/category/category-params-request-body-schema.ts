import Joi from 'joi';

export const categoryParamsRequestBodySchema = Joi.object({
	name: Joi.string()
		.min(2)
		.required(),
	description: Joi.string()
		.min(2)
		.required(),
	callout: Joi.string()
		.min(2)
		.required()
});