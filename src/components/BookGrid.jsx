import React from 'react';
import BookCard from './BookCard';

const BookGrid = ({ books, onBorrow, onReturn }) => {
  if (books.length === 0) {
    return <div className="no-results">Нет книг, соответствующих критериям поиска.</div>;
  }

  return (
    <div className="books-grid">
      {books.map(book => (
        <BookCard key={book.id} book={book} onBorrow={onBorrow} onReturn={onReturn} />
      ))}
    </div>
  );
};

export default BookGrid;