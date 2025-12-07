import * as Joi from '@hapi/joi'

export const configValidationSchema = Joi.object({
  DB_HOST: Joi.string().default('127.0.0.1').required(),
  DB_PORT: Joi.number().default(5432).required(),
  DB_USERNAME: Joi.string().default('postgres').required(),
  DB_PASSWORD: Joi.string().default('postgres').required(),
  DB_DATABASE: Joi.string().default('task-management').required(),
  STAGE: Joi.string().default('development').required(),
  JWT_SECRET: Joi.string().default('secretKey').required(),
})
