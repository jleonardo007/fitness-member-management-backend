import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  CreateDateColumn,
  UpdateDateColumn,
  JoinColumn,
  ManyToOne,
  Index,
} from 'typeorm';

import { User, Membership } from '@entities';

@Entity()
export class CheckIn {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, (user) => user.checkins)
  @JoinColumn({ name: 'member_id' })
  member: User;

  @Index('idx_checkin_member')
  @Column({ name: 'member_id' })
  memberId: string;

  @OneToOne(() => Membership)
  @JoinColumn({ name: 'membership_id' })
  membership: Membership;

  @Column({ name: 'membership_id' })
  membershipId: string;

  @Index('idx_checkin_date')
  @Column({ type: 'timestamp' })
  lastCheckin: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
