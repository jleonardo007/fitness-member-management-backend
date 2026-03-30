import { AppDataSource } from '@config/database';
import { Plan } from '@entities';

export const PlanRepository = AppDataSource.getRepository(Plan).extend({
  async findAllPlans() {
    return this.find({
      order: { createdAt: 'ASC' },
    });
  },
});
