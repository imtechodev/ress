import React, { useState } from 'react';

const BorrowModal = ({ isOpen, onClose, book, onSubmit }) => {
  const [form, setForm] = useState({
    reader: '',
    days: 14,
    cardid: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(book, form);
    setForm({
      reader: '',
      days: 14,
      cardid: '',
    });
    onClose();
  };

  if (!isOpen || !book) return null;

  const price = book.calculatePrice(form.days);

  return (
    <div className="modal-overlay open">
      <div className="modal">
        <div className="modal-header">
          <span className="modal-title">Выдать книгу</span>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <form className="modal-body" onSubmit={handleSubmit}>
          <div className="borrow-info">
            <div className="borrow-book-title">{book.title}</div>
            <div className="borrow-price-calc">
              Стоимость: {book._basePrice}₽ × {form.days} дней
            </div>
            <div className="borrow-price-val">{price}₽</div>
          </div>
          <div className="form-row">
            <label className="form-label">ФИО читателя</label>
            <input type="text" className="form-input" name="reader" value={form.reader} onChange={handleChange} placeholder="Иванов Иван Иванович" required />
          </div>
          <div className="form-row-2">
            <div className="form-row" style={{ margin: 0 }}>
              <label className="form-label">Срок возврата (дней)</label>
              <input type="number" className="form-input" name="days" value={form.days} onChange={handleChange} min="1" max="60" required />
            </div>
            <div className="form-row" style={{ margin: 0 }}>
              <label className="form-label">Читательский билет</label>
              <input type="text" className="form-input" name="cardid" value={form.cardid} onChange={handleChange} placeholder="LIB-00000" required />
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-cancel" onClick={onClose}>Отмена</button>
            <button type="submit" className="btn-submit">Выдать книгу</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BorrowModal;