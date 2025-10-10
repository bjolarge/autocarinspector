import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { LoanApplication } from '../../loan/entities/loan-application.entity';
import { Valuation } from '../../valuation/entities/valuation.entity';

@Entity()
export class Vehicle {
@PrimaryGeneratedColumn()
id: number;


@Column({ unique: true })
vin: string;


@Column()
make: string;


@Column()
model: string;


@Column()
year: number;


@Column({ nullable: true })
mileage?: number;


@OneToMany(() => Valuation, (v) => v.vehicle)
valuations: Valuation[];


@OneToMany(() => LoanApplication, (l) => l.vehicle)
loanApplications: LoanApplication[];
}