import { User } from '@entities';
import { UserRepository } from '@repositories';
import { NotFoundException } from '@exceptions';
import { env } from '@config/environment';

class MemberService {
  private sanitizeMember(member: User) {
    const { passwordHash: _a, ...sanitized } = member;
    return sanitized;
  }

  async getMembers(page: number, pageSize: number) {
    const limit = Math.min(pageSize, env.MAX_PAGE_SIZE);
    const result = await UserRepository.findMembers(page, limit);

    return {
      ...result,
      members: result.members.map(this.sanitizeMember),
    };
  }

  async getMemberById(id: string) {
    const member = await UserRepository.findMemberById(id);

    if (!member) {
      throw new NotFoundException('Member not found', 'MEMBER_NOT_FOUND');
    }

    return this.sanitizeMember(member);
  }

  async searchMembers(query: string) {
    const members = await UserRepository.searchMembers(query);

    if (!members.length) {
      throw new NotFoundException('No members found', 'MEMBERS_NOT_FOUND');
    }

    return members.map(this.sanitizeMember);
  }
}

export const memberService = new MemberService();
