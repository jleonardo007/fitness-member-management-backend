import bcrypt from 'bcrypt';
import { AppDataSource } from '../data-source';
import { env } from '@config/environment';
import { logger } from '@config/logger';
import { User } from '@entities';
import { IdentificationType, UserRoles } from '@appTypes';

const adminData = {
  email: env.ADMIN_EMAIL,
  password: env.ADMIN_PASSWORD,
  firstName: env.ADMIN_NAME,
  lastName: 'Fitness',
  role: UserRoles.ADMIN,
  identificationType: IdentificationType.DNI,
  identificationNumber: '1000000000',
};

export const adminSeed = async (dataSource: typeof AppDataSource) => {
  const userRepository = dataSource.getRepository(User);

  const existingAdmin = await userRepository.findOne({
    where: { role: UserRoles.ADMIN, email: env.ADMIN_EMAIL },
  });

  if (existingAdmin) {
    logger.warn('Admin user already seeded, skipping...');
    return;
  }

  const passwordHash = await bcrypt.hash(adminData.password, env.SALT_ROUNDS);
  await userRepository
    .createQueryBuilder()
    .insert()
    .into(User)
    .values({
      passwordHash,
      ...adminData,
    })
    .execute();

  logger.info(`Admin user seeded successfully — email: ${adminData.email}`);
};
