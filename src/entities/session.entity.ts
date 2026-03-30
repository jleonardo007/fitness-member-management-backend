import {
  PrimaryGeneratedColumn,
  Entity,
  ManyToOne,
  Column,
  CreateDateColumn,
  JoinColumn,
  Index,
} from 'typeorm';
import { User } from '@entities';
import { SessionRevokeReason } from '@appTypes';

@Entity({ name: 'user_sessions' })
export class Session {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, (user) => user.sessions, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Index('idx_sessions_user')
  @Column({ name: 'user_id' })
  userId: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  refreshTokenHash: string;

  @Column({ type: 'boolean', default: false })
  isRevoked: boolean;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: true,
  })
  revokedReason: SessionRevokeReason | null;

  @Column({ type: 'timestamp' })
  expiresAt: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
