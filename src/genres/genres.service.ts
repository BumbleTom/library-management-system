import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class GenresService {
  private genres = [
    { id: 1, name: 'Fiction' },
    { id: 2, name: 'Technology' },
  ];

  create(createGenreDto: any) {
    const genre = {
      id: this.genres.length + 1,
      ...createGenreDto,
    };

    this.genres.push(genre);

    return genre;
  }

  findAll() {
    return this.genres;
  }

  findOne(id: number) {
    const genre = this.genres.find(
      (genre) => genre.id === id,
    );

    if (!genre) {
      throw new NotFoundException(
        'Genre not found',
      );
    }

    return genre;
  }

  update(id: number, updateGenreDto: any) {
    const genre = this.findOne(id);

    Object.assign(
      genre,
      updateGenreDto,
    );

    return genre;
  }

  remove(id: number) {
    const genre = this.findOne(id);

    this.genres = this.genres.filter(
      (genre) => genre.id !== id,
    );

    return genre;
  }
}