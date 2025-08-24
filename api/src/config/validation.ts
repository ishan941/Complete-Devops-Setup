import * as Joi from 'joi';

const validationSchema = Joi.object({
    NODE_ENV: Joi.string().valid('development', 'test', 'production').default('development'),
    APP_NAME: Joi.string().default('api'),
    PORT: Joi.number().default(3000),
});

export default validationSchema;
