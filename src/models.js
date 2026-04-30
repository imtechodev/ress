// ═══════════════════════════════════════════════════════
//  OOP АРХИТЕКТУРА БИБЛИОТЕЧНОЙ СИСТЕМЫ
// ═══════════════════════════════════════════════════════

// ── АБСТРАКЦИЯ: Базовый продукт ──────────────────────
class BaseProduct {
  #id;
  #internalCode;

  constructor(title, author, basePrice, year) {
    this.#id = 'PROD_' + Date.now() + '_' + Math.random().toString(36).substr(2,5);
    this.#internalCode = Math.random().toString(36).substr(2, 8).toUpperCase();
    this.title = title;
    this.author = author;
    this._basePrice = basePrice;
    this.year = year;
  }

  // Геттер — инкапсуляция ID
  get id() { return this.#id; }
  get internalCode() { return this.#internalCode; }

  // ПОЛИМОРФИЗМ: переопределяется в подклассах
  calculatePrice(days = 1) {
    return this._basePrice * days;
  }

  getInfo() {
    return `${this.title} / ${this.author} (${this.year})`;
  }
}

// ── НАСЛЕДОВАНИЕ: Книга расширяет BaseProduct ────────
class Book extends BaseProduct {
  #borrowerId = null;    // ИНКАПСУЛЯЦИЯ: приватное поле
  #fineBalance = 0;      // ИНКАПСУЛЯЦИЯ: скрытый баланс штрафов

  constructor(title, author, basePrice, year, category, bookType = 'standard') {
    super(title, author, basePrice, year);
    this.category = category;
    this.bookType = bookType;
    this.status = 'available'; // available | borrowed | overdue
    this.borrowerName = null;
    this.borrowerCard = null;
    this.borrowDate = null;
    this.dueDate = null;
    this.borrowDays = 0;
  }

  // ПОЛИМОРФИЗМ: базовая формула
  calculatePrice(days = 1) {
    return this._basePrice * days;
  }

  // Получить штраф через геттер (инкапсуляция)
  get fineBalance() { return this.#fineBalance; }
  set fineBalance(v) { this.#fineBalance = Math.max(0, v); }
  get borrowerId() { return this.#borrowerId; }

  borrow(readerName, cardId, days) {
    if (this.status !== 'available') throw new Error('Книга недоступна');
    this.#borrowerId = cardId;
    this.borrowerName = readerName;
    this.borrowerCard = cardId;
    this.borrowDate = new Date();
    this.dueDate = new Date(Date.now() + days * 86400000);
    this.borrowDays = days;
    this.status = 'borrowed';
  }

  returnBook() {
    const today = new Date();
    const fine = this.calculateFine(today);
    this.#borrowerId = null;
    this.borrowerName = null;
    this.borrowerCard = null;
    this.status = 'available';
    this.#fineBalance = 0;
    return fine;
  }

  calculateFine(today) {
    if (this.status !== 'borrowed') return 0;
    const daysOverdue = Math.max(0, Math.floor((today - this.dueDate) / 86400000));
    if (daysOverdue === 0) return 0;
    const fine = daysOverdue * 10; // 10₽ per day
    this.#fineBalance = fine;
    if (daysOverdue > 0) this.status = 'overdue';
    return fine;
  }

  getDueStatus() {
    if (this.status !== 'borrowed') return null;
    const today = new Date();
    const daysLeft = Math.ceil((this.dueDate - today) / 86400000);
    if (daysLeft < 0) return 'overdue';
    if (daysLeft <= 3) return 'warning';
    return 'ok';
  }
}

export { Book };