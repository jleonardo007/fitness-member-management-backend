import { AppDataSource } from '../data-source';
import { logger } from '@config/logger';
import { planSeed } from './plans';
import { adminSeed } from './admin';

export const runSeeds = async (dataSource: typeof AppDataSource = AppDataSource) => {
  if (!dataSource.isInitialized) {
    await dataSource.initialize();
    logger.info('Database connected successfully');
  }

  logger.info('Running seeds...');
  await planSeed(dataSource);
  await adminSeed(dataSource);
  logger.info('All seeds executed successfully');
};

runSeeds().catch((error) => {
  logger.error('Error running seeds:', error);
  process.exit(1);
});
