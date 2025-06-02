import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
} from 'typeorm';
import { Child } from './child.entity';

@Entity()
export class Family {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  responsibleName: string;

  @Column()
  relationship: string;

  @Column()
  gender: string;

  @Column({ unique: true })
  cpf: string;

  @Column()
  rg: string;

  @Column()
  profession: string;

  @Column('decimal', { precision: 10, scale: 2 })
  monthlyIncome: number;

  @Column()
  phone: string;

  @Column({ nullable: true })
  nis: string;

  @Column({ nullable: true })
  voterTitle: string;

  @Column()
  maritalStatus: string;

  @Column()
  address: string;

  @CreateDateColumn()
  createdAt: Date;

  @OneToMany(() => Child, (child) => child.family, { cascade: true })
  children: Child[];
}
