import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { LoanApplication } from '../../loan/entities/loan-application.entity';

@Entity()
export class Offer {
@PrimaryGeneratedColumn()
id: number;

@ManyToOne(() => LoanApplication)
loan: LoanApplication;

@Column('float')
amount: number;

@Column()
terms: string;

@CreateDateColumn()
createdAt: Date;
}