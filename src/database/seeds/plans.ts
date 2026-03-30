import { AppDataSource } from '../data-source';
import { logger } from '@config/logger';
import { Plan } from '@entities';
import { Tier } from '@appTypes';

const plans = [
  {
    tier: Tier.BASIC,
    price: 29.99,
  },
  {
    tier: Tier.PREMIUM,
    price: 59.99,
  },
  {
    tier: Tier.VIP,
    price: 99.99,
  },
];

export const planSeed = async (dataSource: typeof AppDataSource) => {
  const planRepository = dataSource.getRepository(Plan);
  const existingPlans = await planRepository.count();

  if (existingPlans > 0) {
    logger.warn('Plans already seeded, skipping...');
    return;
  }

  const planEntities = plans.map((plan) =>
    planRepository.save(
      planRepository.create({
        ...plan,
        createdBy: null,
        createdById: null,
      })
    )
  );

  await Promise.all(planEntities);

  logger.info(`Seeded ${plans.length} plans successfully`);
};
