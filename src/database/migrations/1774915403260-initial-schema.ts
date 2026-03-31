import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialSchema1774915403260 implements MigrationInterface {
  name = 'InitialSchema1774915403260';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "user_sessions" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "user_id" uuid NOT NULL, "refresh_token_hash" character varying(255) NOT NULL, "is_revoked" boolean NOT NULL DEFAULT false, "revoked_reason" character varying(50), "expires_at" TIMESTAMP NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_cc132fa5f7a96610010e293e526" UNIQUE ("refresh_token_hash"), CONSTRAINT "PK_e93e031a5fed190d4789b6bfd83" PRIMARY KEY ("id"))`
    );
    await queryRunner.query(
      `CREATE TABLE "plan" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "tier" character varying(50) NOT NULL, "price" numeric(10,2) NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "created_by_id" uuid, CONSTRAINT "PK_54a2b686aed3b637654bf7ddbb3" PRIMARY KEY ("id"))`
    );
    await queryRunner.query(
      `CREATE TABLE "membership" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "status" character varying(50) NOT NULL, "start_date" TIMESTAMP NOT NULL, "renovate_at" TIMESTAMP NOT NULL, "cancel_date" TIMESTAMP, "cancel_reason" text, "checkin_count" integer NOT NULL DEFAULT '0', "member_id" uuid NOT NULL, "plan_id" uuid NOT NULL, "assigned_by_id" uuid, "canceled_by_id" uuid, CONSTRAINT "PK_83c1afebef3059472e7c37e8de8" PRIMARY KEY ("id"))`
    );
    await queryRunner.query(
      `CREATE TABLE "check_in" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "member_id" uuid NOT NULL, "membership_id" uuid NOT NULL, "last_checkin" TIMESTAMP NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "REL_6da723810ea9486a0c1965355d" UNIQUE ("membership_id"), CONSTRAINT "PK_9c026e16735aea10812a3888d6c" PRIMARY KEY ("id"))`
    );
    await queryRunner.query(
      `CREATE TABLE "user" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "email" character varying(255) NOT NULL, "password_hash" character varying(255) NOT NULL, "first_name" character varying(100) NOT NULL, "last_name" character varying(100) NOT NULL, "role" character varying(50) NOT NULL, "identification_type" character varying(50) NOT NULL, "identification_number" bigint NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_e12875dfb3b1d92d7d7c5377e22" UNIQUE ("email"), CONSTRAINT "UQ_41a4336c3dc23449263ee5a0dd0" UNIQUE ("identification_number"), CONSTRAINT "PK_cace4a159ff9f2512dd42373760" PRIMARY KEY ("id"))`
    );
    await queryRunner.query(
      `ALTER TABLE "user_sessions" ADD CONSTRAINT "FK_e9658e959c490b0a634dfc54783" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE NO ACTION`
    );
    await queryRunner.query(
      `ALTER TABLE "plan" ADD CONSTRAINT "FK_a71d1ee79df447547d4c835e52c" FOREIGN KEY ("created_by_id") REFERENCES "user"("id") ON DELETE SET NULL ON UPDATE NO ACTION`
    );
    await queryRunner.query(
      `ALTER TABLE "membership" ADD CONSTRAINT "FK_f2a84d9c3e2bc7890c08500042b" FOREIGN KEY ("member_id") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    );
    await queryRunner.query(
      `ALTER TABLE "membership" ADD CONSTRAINT "FK_e270c516189a3f2609c413ca451" FOREIGN KEY ("plan_id") REFERENCES "plan"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    );
    await queryRunner.query(
      `ALTER TABLE "membership" ADD CONSTRAINT "FK_cb7d3eeb25e033c29ce3bdb3cf1" FOREIGN KEY ("assigned_by_id") REFERENCES "user"("id") ON DELETE SET NULL ON UPDATE NO ACTION`
    );
    await queryRunner.query(
      `ALTER TABLE "membership" ADD CONSTRAINT "FK_1a957b7f6e67064131564285583" FOREIGN KEY ("canceled_by_id") REFERENCES "user"("id") ON DELETE SET NULL ON UPDATE NO ACTION`
    );
    await queryRunner.query(
      `ALTER TABLE "check_in" ADD CONSTRAINT "FK_a350fde5d05ca1dcfb36a8e1dd4" FOREIGN KEY ("member_id") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    );
    await queryRunner.query(
      `ALTER TABLE "check_in" ADD CONSTRAINT "FK_6da723810ea9486a0c1965355d7" FOREIGN KEY ("membership_id") REFERENCES "membership"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "check_in" DROP CONSTRAINT "FK_6da723810ea9486a0c1965355d7"`
    );
    await queryRunner.query(
      `ALTER TABLE "check_in" DROP CONSTRAINT "FK_a350fde5d05ca1dcfb36a8e1dd4"`
    );
    await queryRunner.query(
      `ALTER TABLE "membership" DROP CONSTRAINT "FK_1a957b7f6e67064131564285583"`
    );
    await queryRunner.query(
      `ALTER TABLE "membership" DROP CONSTRAINT "FK_cb7d3eeb25e033c29ce3bdb3cf1"`
    );
    await queryRunner.query(
      `ALTER TABLE "membership" DROP CONSTRAINT "FK_e270c516189a3f2609c413ca451"`
    );
    await queryRunner.query(
      `ALTER TABLE "membership" DROP CONSTRAINT "FK_f2a84d9c3e2bc7890c08500042b"`
    );
    await queryRunner.query(`ALTER TABLE "plan" DROP CONSTRAINT "FK_a71d1ee79df447547d4c835e52c"`);
    await queryRunner.query(
      `ALTER TABLE "user_sessions" DROP CONSTRAINT "FK_e9658e959c490b0a634dfc54783"`
    );
    await queryRunner.query(`DROP TABLE "user"`);
    await queryRunner.query(`DROP TABLE "check_in"`);
    await queryRunner.query(`DROP TABLE "membership"`);
    await queryRunner.query(`DROP TABLE "plan"`);
    await queryRunner.query(`DROP TABLE "user_sessions"`);
  }
}
