import { Column, PrimaryGeneratedColumn } from 'typeorm';

export class CreateLoan {
@PrimaryGeneratedColumn()
id:number;

@Column()
vin: string;

@Column()
applicantName: string;

@Column()
applicantEmail: string;

@Column()
requestedAmount: number;
}