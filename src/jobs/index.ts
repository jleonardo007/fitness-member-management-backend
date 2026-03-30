import { membershipExpirationJob } from './membership-expiration.job';
import { logger } from '@config/logger';

const jobs = [{ name: 'membershipExpirationJob', instance: membershipExpirationJob }];

export const startJobs = (): void => {
  jobs.forEach(({ name, instance }) => {
    instance.start();
    logger.info(`Job scheduled: ${name}`);
  });
};
