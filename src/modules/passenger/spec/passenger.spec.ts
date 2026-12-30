import { HttpStatus } from '@nestjs/common';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import { Test } from '@nestjs/testing';
import jwt from 'jsonwebtoken';
import { randomUUID } from 'node:crypto';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { ApplicationModule } from '../../app.module.js';
import { PrismaService } from '../../common/index.js';
import { PassengerData } from '../model/index.js';

/**
 * Passenger API end-to-end tests
 *
 * This test suite performs end-to-end tests on the passenger API endpoints,
 * allowing us to test the behavior of the API and making sure that it fits
 * the requirements.
 */
describe('Passenger API', () => {

    let app: NestFastifyApplication;
    let prisma: PrismaService;

    // Unique name, such that the tests only remove the records they created
    const firstName = `John-${randomUUID()}`;

    beforeAll(async () => {

        const module = await Test.createTestingModule({
            imports: [ApplicationModule],
        })
        .compile();

        app = module.createNestApplication<NestFastifyApplication>(new FastifyAdapter());
        await app.init();
        await app.getHttpAdapter().getInstance().ready();

        prisma = app.get(PrismaService);
    });

    afterAll(async () => {
        await prisma.passenger.deleteMany({ where: { firstName } });
        await app.close();
    });

    it('Should return passenger list', async () =>

        request(app.getHttpServer())
            .get('/passengers')
            .expect(HttpStatus.OK)
            .then(response => {
                expect(response.body).toBeInstanceOf(Array);
            })
    );

    it('Should insert new passenger in the API', async () => {

        const token = jwt.sign({ role: 'restricted' }, `${process.env.JWT_SECRET}`, {
            algorithm: 'HS256',
            issuer: `${process.env.JWT_ISSUER}`
        });

        return request(app.getHttpServer())
            .post('/passengers')
            .set('Authorization', `Bearer ${token}`)
            .send({
                firstName,
                lastName: 'Doe'
            })
            .expect(HttpStatus.CREATED)
            .then(response => {
                const passenger = response.body as PassengerData;
                expect(passenger.firstName).toEqual(firstName);
                expect(passenger.lastName).toEqual('Doe');
            });
    });

});
