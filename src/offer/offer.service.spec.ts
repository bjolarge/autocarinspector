// import { Test, TestingModule } from '@nestjs/testing';
// import { OfferService } from './offer.service';
// import { getRepositoryToken } from '@nestjs/typeorm';
// import { Offer } from './entities/offer.entity';
// import { LoanService } from '../loan/loan.service';
// import { NotFoundException } from '@nestjs/common';
// import { Repository } from 'typeorm';
// import { CreateOfferDto } from './dto/create-offer.dto';

// describe('OfferService', () => {
//   let service: OfferService;
//   let repo: jest.Mocked<Repository<Offer>>;
//   let loanService: { findOne: jest.Mock };

//   beforeEach(async () => {
//     const module: TestingModule = await Test.createTestingModule({
//       providers: [
//         OfferService,
//         {
//           provide: getRepositoryToken(Offer),
//           useValue: {
//             create: jest.fn(),
//             save: jest.fn(),
//             find: jest.fn(),
//           },
//         },
//         {
//           provide: LoanService,
//           useValue: {
//             findOne: jest.fn(),
//           },
//         },
//       ],
//     }).compile();

//     service = module.get<OfferService>(OfferService);
//     repo = module.get(getRepositoryToken(Offer));
//     loanService = module.get(LoanService);
//   });

//   describe('create', () => {
//     it('should create and save an offer when loan exists', async () => {
//       const dto: CreateOfferDto = {
//         loanId: 1,
//         amount: 5000,
//         terms: '12 months at 20% APR',
//       };

//       const mockLoan = { id: 1, applicantName: 'John Kolade' };
//       const mockOffer = {
//         id: 10,
//         amount: dto.amount,
//         terms: dto.terms,
//         loan: mockLoan,
//         createdAt: new Date(),
//       } as unknown as Offer;

//       loanService.findOne.mockResolvedValue(mockLoan);
//       repo.create.mockReturnValue(mockOffer);
//       repo.save.mockResolvedValue(mockOffer);

//       const result = await service.create(dto);

//       expect(loanService.findOne).toHaveBeenCalledWith(dto.loanId);
//       expect(repo.create).toHaveBeenCalledWith({
//         loan: mockLoan,
//         amount: dto.amount,
//         terms: dto.terms,
//       });
//       expect(repo.save).toHaveBeenCalledWith(mockOffer);
//       expect(result).toEqual(mockOffer);
//     });

//     it('should throw NotFoundException when loan is not found', async () => {
//       const dto: CreateOfferDto = {
//         loanId: 99,
//         amount: 7000,
//         terms: '24 months at 25% APR',
//       };

//       loanService.findOne.mockResolvedValue(null);

//       await expect(service.create(dto)).rejects.toThrow(NotFoundException);
//       expect(loanService.findOne).toHaveBeenCalledWith(dto.loanId);
//       expect(repo.create).not.toHaveBeenCalled();
//       expect(repo.save).not.toHaveBeenCalled();
//     });
//   });

//   describe('findAll', () => {
//     it('should return all offers', async () => {
//       const mockOffers = [
//         {
//           id: 1,
//           amount: 4000,
//           terms: '12 months at 18%',
//           loan: { id: 1, applicantName: 'Jane Doe' },
//           createdAt: new Date(),
//         },
//       ] as unknown as Offer[];

//       repo.find.mockResolvedValue(mockOffers);

//       const result = await service.findAll();

//       expect(repo.find).toHaveBeenCalledWith({ relations: ['loan'] });
//       expect(result).toEqual(mockOffers);
//     });
//   });
// });

import { Test, TestingModule } from '@nestjs/testing';
import { OfferService } from './offer.service';
import { LoanService } from '../loan/loan.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Offer } from './entities/offer.entity';

describe('OfferService', () => {
  let service: OfferService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OfferService,
        {
          provide: getRepositoryToken(Offer),
          useValue: {
            find: jest.fn(),
            save: jest.fn(),
          },
        },
        {
          provide: LoanService,
          useValue: { updateStatus: jest.fn() },
        },
      ],
    }).compile();

    service = module.get<OfferService>(OfferService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
