import { Type } from '@nestjs/common';
import { ExpressAdapter } from '@nestjs/platform-express';
import { FastifyAdapter } from '@nestjs/platform-fastify';
export type HttpAdapter = ExpressAdapter | FastifyAdapter;
export type Adapter = Type<HttpAdapter>;

export const platforms: Adapter[] = [ExpressAdapter, FastifyAdapter];
