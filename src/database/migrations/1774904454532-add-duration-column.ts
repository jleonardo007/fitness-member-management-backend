import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddDurationColumn1774904454532 implements MigrationInterface {
  name = 'AddDurationColumn1774904454532';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "membership" ADD "duration" character varying(50) NOT NULL DEFAULT 'monthly'`
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "membership" DROP COLUMN "duration"`);
  }
}
