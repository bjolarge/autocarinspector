import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Vehicle } from '../../vehicle/entities/vehicle.entity';


export enum LoanStatus { PENDING = 'PENDING', APPROVED = 'APPROVED', REJECTED = 'REJECTED', FUNDED = 'FUNDED' }


@Entity()
export class LoanApplication {
@PrimaryGeneratedColumn()
id: number;


@ManyToOne(() => Vehicle, (v) => v.loanApplications, { cascade: true, eager: true })
vehicle: Vehicle;


@Column()
applicantName: string;


@Column()
applicantEmail: string;


@Column('float')
requestedAmount: number;


@Column({ type: 'text', default: LoanStatus.PENDING })
status: string;


@CreateDateColumn()
createdAt: Date;
}