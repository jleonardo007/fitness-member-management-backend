import request from 'supertest';
import { AppDataSource } from '../../src/config/database';
import { MembershipStatus, MembershipDuration } from '../../src/types';
import { loginAs } from '../helpers/auth.helper';
import { managerFactory, memberFactory } from '../fixtures';
import { CreateUserDto } from '../../src/dtos';

describe('Membership endpoints', () => {
  let app: any;
  let PlanRepository: any;
  let authService: any;

  let managerCookies: string;
  let memberId: string;
  let plan: any;
  let membershipId: string;

  let managerData: CreateUserDto;
  let memberData: CreateUserDto;
  let managerId: string;

  beforeAll(async () => {
    // Initialize DataSource first
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    // Lazy imports AFTER DataSource initialization
    const { runSeeds } = await import('../../src/database/seeds');
    await runSeeds(AppDataSource);

    const appModule = await import('../../src/app');
    app = appModule.default;

    const repoModule = await import('../../src/repositories');
    PlanRepository = repoModule.PlanRepository;

    const serviceModule = await import('../../src/services');
    authService = serviceModule.authService;

    // Create manager and member
    managerData = managerFactory();
    memberData = memberFactory();
    const { savedUser: manager } = await authService.createUser(managerData);
    const { savedUser: member } = await authService.createUser(memberData);
    memberId = member.id;
    managerId = manager.id;

    // Login as manager
    managerCookies = await loginAs(managerData.email, managerData.password);
  });

  afterAll(async () => {
    if (AppDataSource.isInitialized) {
      await AppDataSource.destroy();
    }
  });

  afterEach(async () => {
    const { AppDataSource } = await import('../../src/database/data-source');

    if (!AppDataSource.isInitialized) return;
  });

  afterAll(async () => {
    const { AppDataSource } = await import('../../src/database/data-source');

    if (!AppDataSource.isInitialized) return;

    await AppDataSource.query(`
    TRUNCATE TABLE
      check_in,
      user_sessions,
      membership,
      plan,
      "user"
    RESTART IDENTITY CASCADE
  `);

    await AppDataSource.destroy();
  });

  describe('POST /assign-membership', () => {
    it('should assign a membership to a member', async () => {
      plan = await PlanRepository.findOneBy({ tier: 'basic' });
      const res = await request(app)
        .post('/api/V1/assign-membership')
        .set('Cookie', managerCookies)
        .send({
          memberId,
          planId: plan.id,
          assignedById: managerId,
          startDate: new Date().toISOString(),
          duration: MembershipDuration.MONTHLY,
        });

      expect(res.status).toBe(201);
      expect(res.body.data).toHaveProperty('id');
      expect(res.body.data.status).toBe(MembershipStatus.ACTIVE);
      membershipId = res.body.data.id;
    });

    it('should return 403 if member already has an active membership', async () => {
      const res = await request(app)
        .post('/api/V1/assign-membership')
        .set('Cookie', managerCookies)
        .send({
          memberId,
          planId: plan.id,
          assignedById: managerId,
          startDate: new Date().toISOString(),
          duration: MembershipDuration.MONTHLY,
        });

      expect(res.status).toBe(403);
    });

    it('should return 422 if dto is invalid', async () => {
      const res = await request(app)
        .post('/api/V1/assign-membership')
        .set('Cookie', managerCookies)
        .send({ memberId: 'invalid-uuid' });

      expect(res.status).toBe(422);
    });

    it('should return 401 if not authenticated', async () => {
      const res = await request(app).post('/api/V1/assign-membership').send({});
      expect(res.status).toBe(401);
    });
  });

  describe('POST /cancel-membership', () => {
    it('should cancel an active membership', async () => {
      const res = await request(app)
        .post('/api/V1/cancel-membership')
        .set('Cookie', managerCookies)
        .send({
          memberId,
          membershipId,
          cancelBy: managerId,
          cancelReason: 'Member requested cancellation of membership',
        });

      expect(res.status).toBe(200);
      expect(res.body.data.status).toBe(MembershipStatus.CANCELED);
    });

    it('should return 404 if membership is not active', async () => {
      const res = await request(app)
        .post('/api/V1/cancel-membership')
        .set('Cookie', managerCookies)
        .send({
          memberId,
          membershipId,
          cancelBy: managerId,
          cancelReason: 'Member requested cancellation of membership',
        });

      expect(res.status).toBe(404);
    });

    it('should return 422 if cancelReason is too short', async () => {
      const res = await request(app)
        .post('/api/V1/cancel-membership')
        .set('Cookie', managerCookies)
        .send({
          memberId,
          membershipId,
          cancelBy: managerId,
          cancelReason: 'short',
        });

      expect(res.status).toBe(422);
    });
  });

  let resMembership: any;
  describe('POST /check-in', () => {
    it('should place a check-in for a member', async () => {
      plan = await PlanRepository.findOneBy({ tier: 'basic' });
      resMembership = await request(app)
        .post('/api/V1/assign-membership')
        .set('Cookie', managerCookies)
        .send({
          memberId,
          planId: plan.id,
          assignedById: managerId,
          startDate: new Date().toISOString(),
          duration: MembershipDuration.MONTHLY,
        });

      const res = await request(app).post('/api/V1/check-in').set('Cookie', managerCookies).send({
        memberId,
        membershipId: resMembership.body.data.id,
        lastCheckin: new Date().toISOString(),
      });

      expect(res.status).toBe(201);
      expect(res.body.data).toHaveProperty('memberId', memberId);
    });

    it('should return 403 if member has no active membership', async () => {
      const res = await request(app).post('/api/V1/check-in').set('Cookie', managerCookies).send({
        memberId,
        membershipId,
        lastCheckin: new Date().toISOString(),
      });

      expect(res.status).toBe(403);
    });

    it('should return 422 if dto is invalid', async () => {
      const res = await request(app)
        .post('/api/V1/check-in')
        .set('Cookie', managerCookies)
        .send({ memberId: 'invalid' });

      expect(res.status).toBe(422);
    });
  });
});
