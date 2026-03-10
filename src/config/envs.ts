/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import 'dotenv/config';

import * as joi from 'joi';

interface EnvsVars {
  PORT: number;
  PORT_PRODUCTS_SERVICE: number;
  HOST_PRODUCTS_SERVICE: string;
  PORT_ORDERS_SERVICE: number;
  HOST_ORDERS_SERVICE: string;
}

const envsSchema = joi
  .object({
    PORT: joi.number().required(),
    PORT_PRODUCTS_SERVICE: joi.number().required(),
    HOST_PRODUCTS_SERVICE: joi.string().required(),
    PORT_ORDERS_SERVICE: joi.number().required(),
    HOST_ORDERS_SERVICE: joi.string().required(),
  })
  .unknown(true);

const { error, value } = envsSchema.validate(process.env);

if (error) {
  throw new Error(`Config validation error: ${error.message}`);
}

const envsVars: EnvsVars = value;

export const envs = {
  port: envsVars.PORT,
  portProductsService: envsVars.PORT_PRODUCTS_SERVICE,
  hostProductsService: envsVars.HOST_PRODUCTS_SERVICE,
  portOrdersService: envsVars.PORT_ORDERS_SERVICE,
  hostOrdersService: envsVars.HOST_ORDERS_SERVICE,
};
