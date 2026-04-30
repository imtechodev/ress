import React, { useState, useEffect } from 'react';
import { Book } from './models.js';
import Header from './components/Header.jsx';
import Toolbar from './components/Toolbar.jsx';
import BookGrid from './components/BookGrid.jsx';
import Sidebar from './components/Sidebar.jsx';
import AddBookModal from './components/AddBookModal.jsx';
import BorrowModal from './components/BorrowModal.jsx';
import ReturnModal from './components/ReturnModal.jsx';
import Toast from './components/Toast.jsx';
import './App.css';

function App() {
  const [books, setBooks] = useState([
    new Book('Война и мир', 'Л.Н. Толстой', 50, 1869, 'fiction'),
    new Book('1984', 'Дж. Оруэлл', 40, 1949, 'sci-fi'),
    new Book('История России', 'С.М. Соловьев', 60, 1851, 'history'),
    new Book('Философия науки', 'К. Поппер', 70, 1959, 'philosophy'),
  ]);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [borrowModalOpen, setBorrowModalOpen] = useState(false);
  const [returnModalOpen, setReturnModalOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = '') => {
    setToast({ message, type });
  };

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(search.toLowerCase()) ||
                          book.author.toLowerCase().includes(search.toLowerCase()) ||
                          book.category.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || book.status === filter;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: books.length,
    available: books.filter(b => b.status === 'available').length,
    overdue: books.filter(b => b.status === 'overdue').length,
    fines: books.reduce((sum, b) => sum + b.fineBalance, 0),
  };

  const handleAddBook = (form) => {
    const newBook = new Book(form.title, form.author, parseInt(form.price), parseInt(form.year), form.category, form.type);
    setBooks(prev => [...prev, newBook]);
    showToast('Книга добавлена в каталог', 'success');
  };

  const handleBorrow = (book) => {
    setSelectedBook(book);
    setBorrowModalOpen(true);
  };

  const handleBorrowSubmit = (book, form) => {
    try {
      book.borrow(form.reader, form.cardid, parseInt(form.days));
      setBooks(prev => [...prev]);
      showToast('Книга выдана', 'success');
    } catch (e) {
      showToast(e.message, 'error');
    }
  };

  const handleReturn = (book) => {
    setSelectedBook(book);
    setReturnModalOpen(true);
  };

  const handleReturnSubmit = (book) => {
    const fine = book.returnBook();
    setBooks(prev => [...prev]);
    if (fine > 0) {
      showToast(`Книга возвращена. Штраф: ${fine}₽`, 'error');
    } else {
      showToast('Книга возвращена', 'success');
    }
  };

  // Update fines periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setBooks(prev => prev.map(book => {
        if (book.status === 'borrowed') {
          book.calculateFine(new Date());
        }
        return book;
      }));
    }, 60000); // every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="App">
      <Header stats={stats} />
      <Toolbar
        search={search}
        onSearchChange={setSearch}
        filter={filter}
        onFilterChange={setFilter}
        onAddBook={() => setAddModalOpen(true)}
      />
      <div className="main">
        <div className="catalog">
          <div className="section-heading">Каталог книг</div>
          <BookGrid books={filteredBooks} onBorrow={handleBorrow} onReturn={handleReturn} />
        </div>
        <Sidebar books={books} />
      </div>
      <AddBookModal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onSubmit={handleAddBook}
      />
      <BorrowModal
        isOpen={borrowModalOpen}
        onClose={() => setBorrowModalOpen(false)}
        book={selectedBook}
        onSubmit={handleBorrowSubmit}
      />
      <ReturnModal
        isOpen={returnModalOpen}
        onClose={() => setReturnModalOpen(false)}
        book={selectedBook}
        onSubmit={handleReturnSubmit}
      />
      <div className="toast-container">
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </div>
    </div>
  );
}

export default App;
