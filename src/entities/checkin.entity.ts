import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  CreateDateColumn,
  UpdateDateColumn,
  JoinColumn,
  ManyToOne,
} from 'typeorm';

import { User, Membership } from '@entities';

@Entity()
export class CheckIn {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, (user) => user.checkins)
  @JoinColumn({ name: 'member_id' })
  member: User;

  @Column({ name: 'member_id' })
  memberId: string;

  @OneToOne(() => Membership)
  @JoinColumn({ name: 'membership_id' })
  membership: Membership;

  @Column({ name: 'membership_id' })
  membershipId: string;

  @Column({ type: 'timestamp' })
  lastCheckin: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
