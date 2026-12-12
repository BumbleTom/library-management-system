import {
  useReadingList,
} from '../context/ReadingListContext';

function Navbar() {
  const { state } =
    useReadingList();

  return (
    <nav>
      <h2>
        Library System
      </h2>

      <p>
        Reading List:
        {state.books.length}
      </p>
    </nav>
  );
}

export default Navbar;