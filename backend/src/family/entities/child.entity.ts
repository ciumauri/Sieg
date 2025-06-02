import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Family } from './family.entity';

@Entity()
export class Child {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column('date')
  birthDate: Date;

  @Column()
  gender: string;

  @Column({ nullable: true })
  cpf: string;

  @Column({ nullable: true })
  rg: string;

  @Column()
  address: string;

  @Column()
  neighborhood: string;

  @Column()
  city: string;

  @Column()
  school: string;

  @Column()
  grade: string;

  @Column()
  shift: string;

  @Column()
  contactPhone: string;

  @Column()
  bloodType: string;

  @Column({ default: false })
  hasSpecialNeeds: boolean;

  @Column({ nullable: true })
  specialNeeds: string;

  @Column({ default: false })
  hasMedicalReport: boolean;

  @Column({ default: false })
  takesMedication: boolean;

  @Column({ nullable: true })
  medicationUsage: string;

  @Column({ nullable: true })
  allergies: string;

  @ManyToOne(() => Family, (family) => family.children, { onDelete: 'CASCADE' })
  family: Family;
}
