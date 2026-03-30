import { AppDataSource } from '@config/database';
import { Membership } from '@entities';
import { MembershipStatus } from '@appTypes';

export const MembershipRepository = AppDataSource.getRepository(Membership).extend({
  async hasActiveMembership(memberId: string, id?: string) {
    const membership = await this.findOne({
      where: { id, memberId, status: MembershipStatus.ACTIVE },
    });

    return !!membership;
  },
});
