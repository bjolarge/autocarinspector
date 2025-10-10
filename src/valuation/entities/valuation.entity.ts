import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Vehicle } from '../../vehicle/entities/vehicle.entity';


@Entity()
export class Valuation {
@PrimaryGeneratedColumn()
id: number;


@ManyToOne(() => Vehicle, (v) => v.valuations, { onDelete: 'CASCADE' })
vehicle: Vehicle;


@Column('float')
estimatedValue: number;


@Column({ nullable: true })
// Autochek asked me to use rapidapi for my vn source
source?: string; 

@CreateDateColumn()
createdAt: Date;
}