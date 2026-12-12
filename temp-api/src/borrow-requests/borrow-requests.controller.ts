import {
  Body,
  Controller,
  Param,
  Patch,
  Post,
} from '@nestjs/common';

import { BorrowRequestsService } from './borrow-requests.service';

import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';

@Controller('borrow-requests')
export class BorrowRequestsController {
  constructor(
    private readonly borrowRequestsService: BorrowRequestsService,
  ) {}

  @Post()
  create(
    @Body()
    dto: CreateBorrowRequestDto,
  ) {
    return this.borrowRequestsService.create(
      dto,
    );
  }

  @Patch(':id')
  updateStatus(
    @Param('id')
    id: string,

    @Body()
    body: {
      status: string;
    },
  ) {
    return this.borrowRequestsService.updateStatus(
      +id,
      body.status,
    );
  }
}