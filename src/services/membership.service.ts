import { addMonths } from 'date-fns';
import { AssignMembershipDTO, CancelMembershipDTO } from '@dtos';
import { ForbiddenException, NotFoundException } from '@exceptions';
import { MembershipRepository } from '@repositories';
import { MembershipStatus } from '@appTypes';
import { MembershipDurationMonths } from '@constants';

class MembershipService {
  async assignMembership(dto: AssignMembershipDTO) {
    const hasMembership = await MembershipRepository.hasActiveMembership(dto.memberId);

    if (hasMembership) {
      throw new ForbiddenException('Member already has an active membership', 'MEMBERSHIP_EXISTS');
    }

    const newMembership = MembershipRepository.create({
      ...dto,
      status: MembershipStatus.ACTIVE,
      renovateAt: addMonths(dto.startDate, MembershipDurationMonths[dto.duration]),
    });
    const savedMembership = await MembershipRepository.save(newMembership);

    return savedMembership;
  }

  async cancelMembership(dto: CancelMembershipDTO) {
    const membership = await MembershipRepository.findOne({
      where: {
        id: dto.membershipId,
        memberId: dto.memberId,
        status: MembershipStatus.ACTIVE,
      },
    });

    if (!membership) {
      throw new NotFoundException(
        'No active membership found for this member',
        'MEMBERSHIP_NOT_FOUND'
      );
    }

    await MembershipRepository.update(dto.membershipId, {
      status: MembershipStatus.CANCELED,
      cancelReason: dto.cancelReason,
      cancelDate: new Date(),
      canceledById: dto.cancelBy,
    });

    return await MembershipRepository.findOneBy({ id: dto.membershipId });
  }
}

export const membershipService = new MembershipService();
