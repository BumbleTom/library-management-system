import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Controller('books')
export class BooksController {
  constructor(
    private readonly booksService: BooksService,
  ) {}

  @Get()
  findAll(
    @Query('genreId') genreId?: string,
    @Query('search') search?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    return this.booksService.findAll(
      genreId ? Number(genreId) : undefined,
      search,
      Number(page),
      Number(limit),
    );
  }

  @Post()
  create(
    @Body() createBookDto: CreateBookDto,
  ) {
    return {
      message: 'Book created',
      data: createBookDto,
    };
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateBookDto: UpdateBookDto,
  ) {
    return {
      message: `Book ${id} updated`,
      data: updateBookDto,
    };
  }

  @Delete(':id')
  remove(
    @Param('id') id: string,
  ) {
    return {
      message: `Book ${id} removed`,
    };
  }
}import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';