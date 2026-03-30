import { AppDataSource } from '@config/database';
import { CheckIn } from '@entities';

export const CheckInRepository = AppDataSource.getRepository(CheckIn).extend({
  async findAllCheckIns(page: number, pageSize: number) {
    const [checkIns, total] = await this.findAndCount({
      relations: {
        member: true,
        membership: true,
      },
      order: { lastCheckin: 'DESC' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    });

    return { checkIns, total, page, pageSize };
  },
});
