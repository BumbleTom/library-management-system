import {
  useEffect,
  useState,
} from 'react';

import { useParams } from 'react-router-dom';

function BookDetail() {
  const { id } = useParams();

  const [book, setBook] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    async function fetchBook() {
      const response =
        await fetch(
          `${import.meta.env.VITE_API_URL}/books/${id}`
        );

      const data =
        await response.json();

      setBook(data);
      setLoading(false);
    }

    fetchBook();
  }, [id]);

  if (loading)
    return <p>Loading...</p>;

  return (
    <div
      style={{
        padding: '20px',
      }}
    >
      <h1>{book.title}</h1>

      <p>
        Author:
        {book.author}
      </p>

      <p>
        ISBN:
        {book.isbn}
      </p>

      <p>
        Copies:
        {book.totalCopies}
      </p>

      <p>
        Genre ID:
        {book.genreId}
      </p>
    </div>
  );
}

export default BookDetail;
