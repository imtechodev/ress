import React from 'react';

const Toolbar = ({ search, onSearchChange, filter, onFilterChange, onAddBook }) => {
  const filters = [
    { key: 'all', label: 'Все' },
    { key: 'available', label: 'Доступные' },
    { key: 'borrowed', label: 'Выданы' },
    { key: 'overdue', label: 'Просрочены' },
  ];

  return (
    <div className="toolbar">
      <div className="search-wrap">
        <span className="search-icon">⌕</span>
        <input
          type="text"
          className="search-input"
          placeholder="Поиск по названию, автору, категории..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      {filters.map(f => (
        <button
          key={f.key}
          className={`filter-btn ${filter === f.key ? 'active' : ''}`}
          onClick={() => onFilterChange(f.key)}
        >
          {f.label}
        </button>
      ))}
      <button className="add-btn" onClick={onAddBook}>+ Добавить книгу</button>
    </div>
  );
};

export default Toolbar;