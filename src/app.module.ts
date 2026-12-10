import { Module } from '@nestjs/common';
import { GenresModule } from './genres/genres.module';
import { BooksModule } from './books/books.module';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    GenresModule,
    BooksModule,
    AuthModule,
    PrismaModule,
  ],
})
export class AppModule {}