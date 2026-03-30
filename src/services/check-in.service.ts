import { CheckInRepository, MembershipRepository } from '@repositories';
import { ForbiddenException } from '@exceptions';
import { PlaceCheckInDTO } from '@dtos';

class CheckInService {
  async placeCheckIn(dto: PlaceCheckInDTO) {
    const { memberId, lastCheckin, membershipId } = dto;

    const hasMembership = await MembershipRepository.hasActiveMembership(memberId, membershipId);

    if (!hasMembership) {
      throw new ForbiddenException(
        'Member does not have an active membership',
        'ACTIVE_MEMBERSHIP_NOT_FOUND'
      );
    }

    let checkIn = await CheckInRepository.findOneBy({ memberId });

    if (!checkIn) {
      checkIn = await CheckInRepository.save(
        CheckInRepository.create({
          memberId,
          membershipId,
          lastCheckin,
        })
      );

      return checkIn;
    }

    await CheckInRepository.update({ memberId }, { lastCheckin });
    await MembershipRepository.increment({ id: membershipId }, 'checkinCount', 1);

    return CheckInRepository.findOneBy({ memberId });
  }

  async getCheckIns(page: number, pageSize: number) {
    return CheckInRepository.findAllCheckIns(page, pageSize);
  }
}

export const checkInService = new CheckInService();
