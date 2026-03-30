import { AppDataSource } from '@config/database';
import { User } from '@entities';
import { UserRoles } from '@appTypes';
import { ILike } from 'typeorm';

export const UserRepository = AppDataSource.getRepository(User).extend({
  async findByEmail(email: string) {
    return this.findOne({ where: { email } });
  },

  async existsByEmail(email: string) {
    const count = await this.countBy({ email });
    return count > 0;
  },

  async findMembers(page: number, pageSize: number) {
    const [members, total] = await this.findAndCount({
      where: { role: UserRoles.MEMBER },
      skip: (page - 1) * pageSize,
      take: pageSize,
      order: { createdAt: 'DESC' },
    });

    return { members, total, page, pageSize };
  },

  async findMemberById(id: string) {
    return this.findOne({
      where: { id, role: UserRoles.MEMBER },
      relations: {
        memberships: {
          plan: true,
        },
        checkins: true,
      },
      order: {
        memberships: { startDate: 'DESC' },
        checkins: { lastCheckin: 'DESC' },
      },
    });
  },

  async searchMembers(query: string) {
    const [firstName, lastName] = query.trim().split(' ');

    return this.find({
      where: [
        { email: ILike(`%${query}%`), role: UserRoles.MEMBER },
        ...(lastName
          ? [
              {
                firstName: ILike(`%${firstName}%`),
                lastName: ILike(`%${lastName}%`),
                role: UserRoles.MEMBER,
              },
            ]
          : [
              {
                firstName: ILike(`%${firstName}%`),
                role: UserRoles.MEMBER,
              },
            ]),
      ],
      relations: {
        memberships: true,
        checkins: true,
      },
      order: {
        firstName: 'ASC',
        memberships: { startDate: 'DESC' },
        checkins: { lastCheckin: 'DESC' },
      },
    });
  },
});
