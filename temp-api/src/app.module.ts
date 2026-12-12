import { Module } from '@nestjs/common';
import { GenresModule } from './genres/genres.module';
import { BooksModule } from './books/books.module';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma/prisma.module';
import { BorrowRequestsModule } from './borrow-requests/borrow-requests.module';
import { BookingsModule } from './bookings/bookings.module';

@Module({
  imports: [
    GenresModule,
    BooksModule,
    AuthModule,
    PrismaModule,
    BorrowRequestsModule,
    BookingsModule,
  ],
})
export class AppModule {}