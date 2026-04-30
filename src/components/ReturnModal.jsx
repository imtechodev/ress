import React from 'react';

const ReturnModal = ({ isOpen, onClose, book, onSubmit }) => {
  if (!isOpen || !book) return null;

  const fine = book.calculateFine(new Date());

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(book);
    onClose();
  };

  return (
    <div className="modal-overlay open">
      <div className="modal">
        <div className="modal-header">
          <span className="modal-title">Вернуть книгу</span>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="borrow-info">
            <div className="borrow-book-title">{book.title}</div>
            <div className="borrow-price-calc">
              Читатель: {book.borrowerName}
            </div>
            {fine > 0 && (
              <div className="borrow-price-calc">
                Штраф за просрочку: <span className="borrow-price-val">{fine}₽</span>
              </div>
            )}
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>Отмена</button>
          <button className="btn-submit" onClick={handleSubmit}>Подтвердить возврат</button>
        </div>
      </div>
    </div>
  );
};

export default ReturnModal;