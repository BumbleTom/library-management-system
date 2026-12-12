import { Link } from 'react-router-dom';

function BookCard({ book }) {
  return (
    <div
      style={{
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '1rem',
      }}
    >
      <h3>{book.title}</h3>

      <p>{book.author}</p>

      <p>ISBN: {book.isbn}</p>

      <Link
        to={`/books/${book.id}`}
      >
        View Details
      </Link>
    </div>
  );
}

export default BookCard;