import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Offer } from './entities/offer.entity';
import { CreateOfferDto } from './dto/create-offer.dto';
import { LoanService } from '../loan/loan.service';


@Injectable()
export class OfferService {
constructor(
@InjectRepository(Offer) private repo: Repository<Offer>,
private loanService: LoanService,
) {}


async create(dto: CreateOfferDto) {
const loan = await this.loanService.findOne(dto.loanId);
if (!loan) throw new NotFoundException('Loan application not found');


const offer = this.repo.create({ loan, amount: dto.amount, terms: dto.terms });
return this.repo.save(offer);
}


async findAll() {
return this.repo.find({ relations: ['loan'] });
}
}