import React from 'react';

const Sidebar = ({ books }) => {
  const borrowers = books.filter(b => b.status === 'borrowed' || b.status === 'overdue');

  const categories = {};
  books.forEach(book => {
    categories[book.category] = (categories[book.category] || 0) + 1;
  });

  const categoryLabels = {
    fiction: 'Художественная',
    'sci-fi': 'Фантастика',
    history: 'История',
    science: 'Наука',
    philosophy: 'Философия',
    biography: 'Биография',
  };

  const spineColors = {
    fiction: '#2d5a3d',
    'sci-fi': '#1a3a6b',
    history: '#b5451b',
    science: '#4a6741',
    philosophy: '#5a3a6b',
    biography: '#c8941a',
  };

  return (
    <div className="sidebar">
      <div className="sidebar-card">
        <div className="sidebar-title">📋 Активные выдачи</div>
        <div>
          {borrowers.map(book => (
            <div key={book.id} className="borrower-item">
              <div className="borrower-name">{book.borrowerName}</div>
              <div className="borrower-book">{book.title}</div>
              <div className={`borrower-due ${book.getDueStatus() === 'overdue' ? 'due-overdue' : book.getDueStatus() === 'warning' ? 'due-warning' : 'due-ok'}`}>
                {book.dueDate ? `до ${book.dueDate.toLocaleDateString('ru-RU')}` : ''}
              </div>
            </div>
          ))}
          {borrowers.length === 0 && <div className="borrower-item">Нет активных выдач</div>}
        </div>
      </div>

      <div className="sidebar-card">
        <div className="sidebar-title">📂 Категории</div>
        <div>
          {Object.entries(categories).map(([cat, count]) => (
            <div key={cat} className="category-row">
              <span>
                <span className="cat-dot" style={{ backgroundColor: spineColors[cat] || '#2d5a3d' }}></span>
                {categoryLabels[cat] || cat}
              </span>
              <span className="cat-count">{count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;