import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, Index } from 'typeorm';

import { MembershipStatus, MembershipDuration } from '@appTypes';
import { User, Plan } from '@entities';

@Entity()
export class Membership {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'varchar',
    length: 50,
  })
  status: MembershipStatus;

  @Column({ type: 'timestamp' })
  startDate: Date;

  @Column({ type: 'timestamp' })
  renovateAt: Date;

  @Column({ type: 'timestamp', nullable: true })
  cancelDate: Date | null;

  @Column({ type: 'text', nullable: true })
  cancelReason: string | null;

  @Column({ type: 'int', default: 0 })
  checkinCount: number;

  @Column({
    type: 'varchar',
    length: 50,
    default: MembershipDuration.MONTHLY,
  })
  duration: MembershipDuration;

  @ManyToOne(() => User, (user) => user.memberships)
  @JoinColumn({ name: 'member_id' })
  member: User;

  @Index('idx_membership_member')
  @Column({ name: 'member_id' })
  memberId: string;

  @ManyToOne(() => Plan, (plan) => plan.memberships)
  @JoinColumn({ name: 'plan_id' })
  plan: Plan;

  @Index('idx_membership_plan')
  @Column({ name: 'plan_id' })
  planId: string;

  @ManyToOne(() => User, (user) => user.createdPlans, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'assigned_by_id' })
  assignedBy: User | null;

  @Column({ name: 'assigned_by_id', nullable: true })
  assignedById: string | null;

  @ManyToOne(() => User, (user) => user.createdPlans, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'canceled_by_id' })
  canceledBy: User | null;

  @Column({ name: 'canceled_by_id', nullable: true })
  canceledById: string | null;
}
