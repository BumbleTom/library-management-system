import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const fiction = await prisma.genre.create({
    data: { name: "Fiction" },
  });

  const technology = await prisma.genre.create({
    data: { name: "Technology" },
  });

  const history = await prisma.genre.create({
    data: { name: "History" },
  });

  const science = await prisma.genre.create({
    data: { name: "Science" },
  });

  await prisma.book.createMany({
    data: [
      {
        title: "Clean Code",
        author: "Robert C. Martin",
        publishedYear: 2008,
        genreId: technology.id,
      },
      {
        title: "The Pragmatic Programmer",
        author: "Andrew Hunt",
        publishedYear: 1999,
        genreId: technology.id,
      },
      {
        title: "Deep Work",
        author: "Cal Newport",
        publishedYear: 2016,
        genreId: technology.id,
      },
      {
        title: "Zero to One",
        author: "Peter Thiel",
        publishedYear: 2014,
        genreId: technology.id,
      },
      {
        title: "1984",
        author: "George Orwell",
        publishedYear: 1949,
        genreId: fiction.id,
      },
      {
        title: "Animal Farm",
        author: "George Orwell",
        publishedYear: 1945,
        genreId: fiction.id,
      },
      {
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        publishedYear: 1937,
        genreId: fiction.id,
      },
      {
        title: "Dune",
        author: "Frank Herbert",
        publishedYear: 1965,
        genreId: fiction.id,
      },
      {
        title: "Sapiens",
        author: "Yuval Noah Harari",
        publishedYear: 2011,
        genreId: history.id,
      },
      {
        title: "Guns, Germs and Steel",
        author: "Jared Diamond",
        publishedYear: 1997,
        genreId: history.id,
      },
      {
        title: "The Wright Brothers",
        author: "David McCullough",
        publishedYear: 2015,
        genreId: history.id,
      },
      {
        title: "A Brief History of Time",
        author: "Stephen Hawking",
        publishedYear: 1988,
        genreId: science.id,
      },
      {
        title: "Cosmos",
        author: "Carl Sagan",
        publishedYear: 1980,
        genreId: science.id,
      },
      {
        title: "The Martian",
        author: "Andy Weir",
        publishedYear: 2011,
        genreId: science.id,
      },
      {
        title: "Astrophysics for People in a Hurry",
        author: "Neil deGrasse Tyson",
        publishedYear: 2017,
        genreId: science.id,
      },
    ],
  });

  console.log("✅ Seed data inserted successfully");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });