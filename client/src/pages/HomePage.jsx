import { useState } from 'react';

import SearchBar from '../components/SearchBar';
import BookGrid from '../components/BookGrid';

function HomePage() {
  const [search, setSearch] =
    useState('');

  const [genreId, setGenreId] =
    useState('');

  return (
    <div style={{ padding: '20px' }}>
      <h1>Library Catalog</h1>

      <SearchBar
        onSearch={setSearch}
      />

      <br />

      <select
        value={genreId}
        onChange={(e) =>
          setGenreId(e.target.value)
        }
      >
        <option value="">
          All Genres
        </option>

        <option value="1">
          Fiction
        </option>

        <option value="2">
          Technology
        </option>

        <option value="3">
          History
        </option>

        <option value="4">
          Science
        </option>
      </select>

      <BookGrid
        search={search}
        genreId={genreId}
      />
    </div>
  );
}

export default HomePage;