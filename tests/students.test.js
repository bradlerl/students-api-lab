require('dotenv').config();
const request = require('supertest');
const { studentsApi } = require('../src/index');
const Test = require('supertest/lib/test');

describe('Students API', () => {
    test('Rejects request without API key', async () => {
        const res = await request(studentsApi).get('/students');
        expect(res.statusCode).toBe(401);
    });

    test('Returns students with valid API key', async () => {
        const res = await request(studentsApi)
            .get('/students')
            .set('x-api-key', process.env.API_KEY);
        
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });
});