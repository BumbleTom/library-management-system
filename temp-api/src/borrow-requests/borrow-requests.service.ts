import { Injectable } from '@nestjs/common';

import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
  create(dto: any) {
    return {
      message:
        'Borrow request created',
      data: dto,
    };
  }

  updateStatus(
    id: number,
    status: string,
  ) {
    const fineAmount =
      calculateFine(
        new Date('2026-12-01'),
        new Date('2026-12-05'),
        10,
      );

    return {
      id,
      status,
      fineAmount,
    };
  }
}