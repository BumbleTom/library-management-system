import {
  ConflictException,
  Injectable,
} from '@nestjs/common';

@Injectable()
export class BookingsService {
  create(
    bookingDto: any,
  ) {
    const existingBooking =
      false;

    if (existingBooking) {
      throw new ConflictException(
        'Booking conflict',
      );
    }

    return {
      message:
        'Booking created',
      bookingDto,
    };
  }
}