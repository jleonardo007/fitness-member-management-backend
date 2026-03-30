import cron from 'node-cron';
import { LessThanOrEqual } from 'typeorm';
import { MembershipRepository } from '@repositories';
import { MembershipStatus } from '@appTypes';
import { logger } from '@config/logger';

const checkExpiredMemberships = async () => {
  try {
    const now = new Date();

    const expiredMemberships = await MembershipRepository.find({
      where: {
        status: MembershipStatus.ACTIVE,
        renovateAt: LessThanOrEqual(now),
      },
    });

    if (!expiredMemberships.length) {
      logger.info('No expired memberships found');
      return;
    }

    await Promise.all(
      expiredMemberships.map((membership) =>
        MembershipRepository.update(membership.id, {
          status: MembershipStatus.EXPIRED,
        })
      )
    );

    logger.info(`Expired ${expiredMemberships.length} memberships successfully`);
  } catch (error) {
    logger.error('Error checking expired memberships:', error);
  }
};

// Runs every day at midnight
export const membershipExpirationJob = cron.schedule('0 0 * * *', checkExpiredMemberships);
