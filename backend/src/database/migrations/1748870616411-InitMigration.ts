import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitMigration1748870616411 implements MigrationInterface {
  name = 'InitMigration1748870616411';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "child" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying NOT NULL, "birth_date" date NOT NULL, "gender" character varying NOT NULL, "cpf" character varying, "rg" character varying, "address" character varying NOT NULL, "neighborhood" character varying NOT NULL, "city" character varying NOT NULL, "school" character varying NOT NULL, "grade" character varying NOT NULL, "shift" character varying NOT NULL, "contact_phone" character varying NOT NULL, "blood_type" character varying NOT NULL, "has_special_needs" boolean NOT NULL DEFAULT false, "special_needs" character varying, "has_medical_report" boolean NOT NULL DEFAULT false, "takes_medication" boolean NOT NULL DEFAULT false, "medication_usage" character varying, "allergies" character varying, "family_id" uuid, CONSTRAINT "PK_4609b9b323ca37c6bc435ec4b6b" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "family" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "responsible_name" character varying NOT NULL, "relationship" character varying NOT NULL, "gender" character varying NOT NULL, "cpf" character varying NOT NULL, "rg" character varying NOT NULL, "profession" character varying NOT NULL, "monthly_income" numeric(10,2) NOT NULL, "phone" character varying NOT NULL, "nis" character varying, "voter_title" character varying, "marital_status" character varying NOT NULL, "address" character varying NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_ff43013d42692d8b4aecbef6da1" UNIQUE ("cpf"), CONSTRAINT "PK_ba386a5a59c3de8593cda4e5626" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "child" ADD CONSTRAINT "FK_562a8ea1e95a9135d0a550fd8d1" FOREIGN KEY ("family_id") REFERENCES "family"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "child" DROP CONSTRAINT "FK_562a8ea1e95a9135d0a550fd8d1"`,
    );
    await queryRunner.query(`DROP TABLE "family"`);
    await queryRunner.query(`DROP TABLE "child"`);
  }
}
