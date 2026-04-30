import React, { useState } from 'react';

const AddBookModal = ({ isOpen, onClose, onSubmit }) => {
  const [form, setForm] = useState({
    title: '',
    author: '',
    category: 'fiction',
    type: 'standard',
    price: 50,
    year: new Date().getFullYear(),
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({
      title: '',
      author: '',
      category: 'fiction',
      type: 'standard',
      price: 50,
      year: new Date().getFullYear(),
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay open">
      <div className="modal">
        <div className="modal-header">
          <span className="modal-title">Добавить новую книгу</span>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <form className="modal-body" onSubmit={handleSubmit}>
          <div className="form-row">
            <label className="form-label">Название книги</label>
            <input type="text" className="form-input" name="title" value={form.title} onChange={handleChange} placeholder="Введите название..." required />
          </div>
          <div className="form-row">
            <label className="form-label">Автор</label>
            <input type="text" className="form-input" name="author" value={form.author} onChange={handleChange} placeholder="Фамилия И.О." required />
          </div>
          <div className="form-row-2">
            <div className="form-row" style={{ margin: 0 }}>
              <label className="form-label">Категория</label>
              <select className="form-select" name="category" value={form.category} onChange={handleChange}>
                <option value="fiction">Художественная</option>
                <option value="sci-fi">Фантастика</option>
                <option value="history">История</option>
                <option value="science">Наука</option>
                <option value="philosophy">Философия</option>
                <option value="biography">Биография</option>
              </select>
            </div>
            <div className="form-row" style={{ margin: 0 }}>
              <label className="form-label">Тип</label>
              <select className="form-select" name="type" value={form.type} onChange={handleChange}>
                <option value="standard">Стандартная</option>
                <option value="rare">Редкая</option>
                <option value="textbook">Учебник</option>
              </select>
            </div>
          </div>
          <div className="form-row-2">
            <div className="form-row" style={{ margin: 0 }}>
              <label className="form-label">Базовая цена (₽/день)</label>
              <input type="number" className="form-input" name="price" value={form.price} onChange={handleChange} placeholder="50" min="10" max="500" required />
            </div>
            <div className="form-row" style={{ margin: 0 }}>
              <label className="form-label">Год издания</label>
              <input type="number" className="form-input" name="year" value={form.year} onChange={handleChange} placeholder="2024" required />
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-cancel" onClick={onClose}>Отмена</button>
            <button type="submit" className="btn-submit">Добавить в каталог</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBookModal;