import React from 'react';

const Header = ({ stats }) => {
  return (
    <header>
      <div className="header-brand">
        <span className="brand-label">Система управления</span>
        <span className="brand-title">АРХИВ</span>
        <span className="brand-subtitle">Городская публичная библиотека · est. 1891</span>
      </div>
      <div className="header-stats">
        <div className="stat-item">
          <span className="stat-num">{stats.total}</span>
          <span className="stat-label">Всего книг</span>
        </div>
        <div className="stat-item">
          <span className="stat-num">{stats.available}</span>
          <span className="stat-label">Доступны</span>
        </div>
        <div className="stat-item">
          <span className="stat-num">{stats.overdue}</span>
          <span className="stat-label">Просрочено</span>
        </div>
        <div className="stat-item">
          <span className="stat-num">{stats.fines}₽</span>
          <span className="stat-label">Штрафы</span>
        </div>
      </div>
    </header>
  );
};

export default Header;