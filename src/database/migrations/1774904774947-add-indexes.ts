import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddIndexes1774904774947 implements MigrationInterface {
  name = 'AddIndexes1774904774947';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE INDEX "idx_sessions_user" ON "user_sessions" ("user_id") `);
    await queryRunner.query(`CREATE INDEX "idx_membership_member" ON "membership" ("member_id") `);
    await queryRunner.query(`CREATE INDEX "idx_membership_plan" ON "membership" ("plan_id") `);
    await queryRunner.query(`CREATE INDEX "idx_checkin_member" ON "check_in" ("member_id") `);
    await queryRunner.query(`CREATE INDEX "idx_checkin_date" ON "check_in" ("last_checkin") `);
    await queryRunner.query(`CREATE INDEX "idx_user_email" ON "user" ("email") `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "public"."idx_user_email"`);
    await queryRunner.query(`DROP INDEX "public"."idx_checkin_date"`);
    await queryRunner.query(`DROP INDEX "public"."idx_checkin_member"`);
    await queryRunner.query(`DROP INDEX "public"."idx_membership_plan"`);
    await queryRunner.query(`DROP INDEX "public"."idx_membership_member"`);
    await queryRunner.query(`DROP INDEX "public"."idx_sessions_user"`);
  }
}
