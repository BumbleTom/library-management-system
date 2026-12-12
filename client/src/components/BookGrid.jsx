import {
  useEffect,
  useState,
} from 'react';

import BookCard from './BookCard';

function BookGrid({
  search,
  genreId,
}) {
  const [books, setBooks] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(null);

  useEffect(() => {
    async function fetchBooks() {
      try {
        setLoading(true);

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/books?search=${search}&genreId=${genreId}`
        );

        if (!response.ok) {
          throw new Error(
            'Failed to fetch books'
          );
        }

        const data =
          await response.json();

        setBooks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();
  }, [search, genreId]);

  if (loading)
    return <p>Loading...</p>;

  if (error)
    return <p>Error: {error}</p>;

  if (books.length === 0)
    return <p>No books found.</p>;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns:
          'repeat(auto-fill,minmax(250px,1fr))',
        gap: '1rem',
      }}
    >
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
        />
      ))}
    </div>
  );
}

export default BookGrid;