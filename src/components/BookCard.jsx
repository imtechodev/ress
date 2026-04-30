import React from 'react';

const BookCard = ({ book, onBorrow, onReturn }) => {
  const categoryLabels = {
    fiction: 'Художественная',
    'sci-fi': 'Фантастика',
    history: 'История',
    science: 'Наука',
    philosophy: 'Философия',
    biography: 'Биография',
  };

  const spineClasses = {
    fiction: 'spine-fiction',
    'sci-fi': 'spine-sci-fi',
    history: 'spine-history',
    science: 'spine-science',
    philosophy: 'spine-philosophy',
    biography: 'spine-biography',
  };

  const statusClasses = {
    available: 'status-available',
    borrowed: 'status-borrowed',
    overdue: 'status-overdue',
  };

  const statusLabels = {
    available: 'Доступна',
    borrowed: 'Выдана',
    overdue: 'Просрочена',
  };

  return (
    <div className="book-card" onClick={() => book.status === 'available' ? onBorrow(book) : onReturn(book)}>
      <div className={`book-spine ${spineClasses[book.category] || 'spine-fiction'}`}></div>
      <div className="book-body">
        <div className="book-category">{categoryLabels[book.category] || book.category}</div>
        <div className="book-title">{book.title}</div>
        <div className="book-author">{book.author}</div>
        <div className="book-meta">
          <div className="book-price">
            {book._basePrice}₽
            <span className="price-note">/день</span>
          </div>
          <div className={`book-status ${statusClasses[book.status]}`}>
            {statusLabels[book.status]}
          </div>
        </div>
      </div>
      <div className="book-actions">
        {book.status === 'available' ? (
          <button className="action-btn primary" onClick={(e) => { e.stopPropagation(); onBorrow(book); }}>
            Выдать
          </button>
        ) : (
          <>
            <button className="action-btn" onClick={(e) => { e.stopPropagation(); onReturn(book); }}>
              Вернуть
            </button>
            {book.status === 'overdue' && (
              <div className="fine-badge">{book.fineBalance}₽</div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default BookCard;