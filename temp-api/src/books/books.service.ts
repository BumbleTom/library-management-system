import { Injectable } from '@nestjs/common';

@Injectable()
export class BooksService {
  findAll(
    genreId?: number,
    search?: string,
    page = 1,
    limit = 10,
  ) {
    const where: any = {};

    if (genreId) {
      where.genreId = genreId;
    }

    if (search) {
      where.OR = [
        {
          title: {
            contains: search,
          },
        },
        {
          author: {
            contains: search,
          },
        },
      ];
    }

    const skip = (page - 1) * limit;

    return {
      message: 'Prisma query preview',
      where,
      skip,
      take: limit,
    };
  }
}