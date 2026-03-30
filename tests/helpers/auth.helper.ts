import request from 'supertest';
import app from '../../src/app';

export const loginAs = async (email: string, password: string) => {
  const res = await request(app).post('/api/V1/sign-in').send({ email, password });
  return res.headers['set-cookie'];
};
