import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  Index,
} from 'typeorm';

import { IdentificationType, UserRoles } from '@appTypes';
import { Session, Plan, Membership, CheckIn } from '@entities';

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index('idx_user_email')
  @Column({
    type: 'varchar',
    length: 255,
    unique: true,
  })
  email: string;

  @Column({
    type: 'varchar',
    length: 255,
  })
  passwordHash: string;

  @Column({
    type: 'varchar',
    length: 100,
  })
  firstName: string;

  @Column({
    type: 'varchar',
    length: 100,
  })
  lastName: string;

  @Column({
    type: 'varchar',
    length: 50,
  })
  role: UserRoles;

  @Column({
    type: 'varchar',
    length: 50,
  })
  identificationType: IdentificationType;

  @Column({
    type: 'bigint',
    unique: true,
  })
  identificationNumber: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => Session, (session) => session.user)
  sessions: Session[];

  @OneToMany(() => Plan, (plan) => plan.createdBy, { nullable: true })
  createdPlans: Plan[] | null;

  @OneToMany(() => Membership, (membership) => membership.member, { nullable: true })
  memberships: Membership[] | null;

  @OneToMany(() => CheckIn, (checkin) => checkin.member, { nullable: true })
  checkins: CheckIn[] | null;

  @OneToMany(() => Membership, (membership) => membership.assignedBy, { nullable: true })
  assignedMemberships: Membership[] | null;

  @OneToMany(() => Membership, (membership) => membership.canceledBy, { nullable: true })
  canceledMemberships: Membership[] | null;
}
