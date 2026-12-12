import {
  IsDateString,
  IsInt,
} from 'class-validator';

export class CreateBorrowRequestDto {
  @IsInt()
  userId: number;

  @IsInt()
  bookId: number;

  @IsDateString()
  dueDate: string;
}