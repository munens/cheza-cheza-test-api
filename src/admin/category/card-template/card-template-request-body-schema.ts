import Joi from 'joi';

export const cardTemplateParamsRequestBodySchema = Joi.object({
	prompt: Joi.string()
		.min(2)
		.required(),
	isActive: Joi.boolean()
		.required()
});