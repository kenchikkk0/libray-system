// Данные книг (пример)
const booksData = [
    {
        id: 1,
        title: "Мастер и Маргарита",
        author: "Михаил Булгаков",
        year: 1967,
        genre: "fiction",
        genreName: "Художественная",
        status: "available",
        description: "Роман Михаила Булгакова о дьяволе, посетившем Москву, и о мастерe, написавшем роман о Понтии Пилате.",
        pages: 480,
        isbn: "978-5-17-002689-9"
    },
    {
        id: 2,
        title: "Преступление и наказание",
        author: "Фёдор Достоевский",
        year: 1866,
        genre: "fiction",
        genreName: "Художественная",
        status: "available",
        description: "Психологический роман о студенте Раскольникове, решившемся на убийство старухи-процентщицы.",
        pages: 672,
        isbn: "978-5-17-002690-5"
    },
    {
        id: 3,
        title: "Война и мир",
        author: "Лев Толстой",
        year: 1869,
        genre: "fiction",
        genreName: "Художественная",
        status: "taken",
        description: "Эпопея Льва Толстого о русской аристократии в эпоху наполеоновских войн.",
        pages: 1296,
        isbn: "978-5-17-002691-2"
    },
    {
        id: 4,
        title: "1984",
        author: "Джордж Оруэлл",
        year: 1949,
        genre: "fantasy",
        genreName: "Фантастика",
        status: "available",
        description: "Антиутопия о тоталитарном обществе, где Большой Брат следит за каждым.",
        pages: 320,
        isbn: "978-5-17-002692-9"
    },
    {
        id: 5,
        title: "Краткая история времени",
        author: "Стивен Хокинг",
        year: 1988,
        genre: "science",
        genreName: "Научная",
        status: "available",
        description: "Научно-популярная книга о происхождении и судьбе Вселенной.",
        pages: 216,
        isbn: "978-5-17-002693-6"
    },
    {
        id: 6,
        title: "История России",
        author: "Николай Карамзин",
        year: 1818,
        genre: "history",
        genreName: "Историческая",
        status: "reserved",
        description: "Фундаментальный труд по истории России от древнейших времён.",
        pages: 896,
        isbn: "978-5-17-002694-3"
    },
    {
        id: 7,
        title: "Гарри Поттер и философский камень",
        author: "Джоан Роулинг",
        year: 1997,
        genre: "fantasy",
        genreName: "Фантастика",
        status: "available",
        description: "Первая книга о приключениях юного волшебника Гарри Поттера.",
        pages: 432,
        isbn: "978-5-17-002695-0"
    },
    {
        id: 8,
        title: "Анна Каренина",
        author: "Лев Толстой",
        year: 1878,
        genre: "fiction",
        genreName: "Художественная",
        status: "taken",
        description: "Роман о трагической любви замужней дамы Анны Карениной.",
        pages: 864,
        isbn: "978-5-17-002696-7"
    }
];

// Данные пользователя
const userData = {
    name: "Иван Иванов",
    ticketNumber: "12345",
    email: "ivan@example.com",
    takenBooks: [3, 8], // ID книг
    reservedBooks: [6],
    history: [1, 2, 4, 5, 7]
};

// Текущая страница
let currentPage = 'main';
let currentBookId = null;

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    renderPopularBooks();
    renderCatalog();
    renderAccount();
    setupNavigation();
    setupSearch();
});

// Навигация
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            showPage(page);
        });
    });
}

// Переключение страниц
function showPage(pageName) {
    // Скрыть все страницы
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Убрать активность с кнопок навигации
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Показать нужную страницу
    document.getElementById(`page-${pageName}`).classList.add('active');
    
    // Активировать кнопку навигации
    const activeLink = document.querySelector(`.nav-link[data-page="${pageName}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
    
    currentPage = pageName;
    window.scrollTo(0, 0);
}

// Поиск
function setupSearch() {
    const searchInput = document.getElementById('mainSearch');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchBooks();
            }
        });
    }
}

function searchBooks() {
    const query = document.getElementById('mainSearch').value.toLowerCase();
    if (!query) {
        showNotification('Введите поисковый запрос', 'error');
        return;
    }
    
    // Поиск по названию, автору, жанру, году
    const filteredBooks = booksData.filter(book => {
        return book.title.toLowerCase().includes(query) ||
               book.author.toLowerCase().includes(query) ||
               book.genreName.toLowerCase().includes(query) ||
               book.year.toString().includes(query);
    });
    
    if (filteredBooks.length === 0) {
        showNotification('Книги не найдены', 'error');
        return;
    }
    
    // Перейти в каталог с отфильтрованными результатами
    showPage('catalog');
    renderCatalog(filteredBooks);
    
    // Сбросить фильтры
    resetFilters();
}

// Применение фильтров
function applyFilters() {
    const status = document.getElementById('filterStatus').value;
    const genre = document.getElementById('filterGenre').value;
    const year = document.getElementById('filterYear').value;
    const author = document.getElementById('filterAuthor').value.toLowerCase();
    
    let filteredBooks = [...booksData];
    
    // Фильтр по статусу
    if (status !== 'all') {
        filteredBooks = filteredBooks.filter(book => book.status === status);
    }
    
    // Фильтр по жанру
    if (genre !== 'all') {
        filteredBooks = filteredBooks.filter(book => book.genre === genre);
    }
    
    // Фильтр по году
    if (year) {
        filteredBooks = filteredBooks.filter(book => book.year.toString() === year);
    }
    
    // Фильтр по автору
    if (author) {
        filteredBooks = filteredBooks.filter(book => 
            book.author.toLowerCase().includes(author)
        );
    }
    
    renderCatalog(filteredBooks);
}

// Сброс фильтров
function resetFilters() {
    document.getElementById('filterStatus').value = 'all';
    document.getElementById('filterGenre').value = 'all';
    document.getElementById('filterYear').value = '';
    document.getElementById('filterAuthor').value = '';
    renderCatalog();
}

// Отображение популярных книг
function renderPopularBooks() {
    const container = document.getElementById('popularBooks');
    const popularBooks = booksData.slice(0, 4);
    
    container.innerHTML = popularBooks.map(book => createBookCard(book)).join('');
}

// Отображение каталога
function renderCatalog(books = booksData) {
    const container = document.getElementById('catalogBooks');
    
    if (books.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 2rem; color: #888;">Книги не найдены</p>';
        return;
    }
    
    container.innerHTML = books.map(book => createBookCard(book, true)).join('');
}

// Создание карточки книги
function createBookCard(book, showActions = false) {
    const statusText = {
        'available': 'Доступна',
        'taken': 'Выдана',
        'reserved': 'Забронирована'
    };
    
    let actionsHtml = '';
    if (showActions) {
        if (book.status === 'available') {
            actionsHtml = `
                <button onclick="event.stopPropagation(); takeBook(${book.id})" class="btn btn-success">Взять</button>
                <button onclick="event.stopPropagation(); reserveBook(${book.id})" class="btn btn-warning">Забронировать</button>
            `;
        } else if (book.status === 'taken') {
            actionsHtml = `
                <button onclick="event.stopPropagation(); showNotification('Книга уже выдана', 'error')" class="btn btn-secondary" disabled>Выдана</button>
            `;
        } else if (book.status === 'reserved') {
            actionsHtml = `
                <button onclick="event.stopPropagation(); showNotification('Книга забронирована', 'error')" class="btn btn-secondary" disabled>Забронирована</button>
            `;
        }
    }
    
    return `
        <div class="book-card" onclick="showBookCard(${book.id})">
            <div class="book-title">${book.title}</div>
            <div class="book-author">${book.author}</div>
            <div class="book-year">Год: ${book.year}</div>
            <div class="book-status status-${book.status}">${statusText[book.status]}</div>
            ${showActions ? `<div class="book-actions">${actionsHtml}</div>` : ''}
        </div>
    `;
}

// Показать карточку книги
function showBookCard(bookId) {
    const book = booksData.find(b => b.id === bookId);
    if (!book) return;
    
    currentBookId = bookId;
    
    const statusText = {
        'available': 'Доступна',
        'taken': 'Выдана',
        'reserved': 'Забронирована'
    };
    
    let actionsHtml = '';
    if (book.status === 'available') {
        actionsHtml = `
            <button onclick="takeBook(${book.id})" class="btn btn-success">Взять книгу</button>
            <button onclick="reserveBook(${book.id})" class="btn btn-warning">Забронировать</button>
        `;
    } else if (book.status === 'taken') {
        actionsHtml = `
            <button onclick="showNotification('Книга уже выдана', 'error')" class="btn btn-secondary" disabled>Книга выдана</button>
        `;
    } else if (book.status === 'reserved') {
        actionsHtml = `
            <button onclick="showNotification('Книга забронирована', 'error')" class="btn btn-secondary" disabled>Книга забронирована</button>
        `;
    }
    
    const html = `
        <div class="book-detail-header">
            <div class="book-cover">📖</div>
            <div class="book-detail-info">
                <h2>${book.title}</h2>
                <p><strong>Автор:</strong> ${book.author}</p>
                <p><strong>Год издания:</strong> ${book.year}</p>
                <p><strong>Жанр:</strong> ${book.genreName}</p>
                <p><strong>Страниц:</strong> ${book.pages}</p>
                <p><strong>ISBN:</strong> ${book.isbn}</p>
                <p><strong>Статус:</strong> <span class="book-status status-${book.status}">${statusText[book.status]}</span></p>
            </div>
        </div>
        <div class="book-description">
            <h3>Описание</h3>
            <p>${book.description}</p>
        </div>
        <div class="book-detail-actions">
            ${actionsHtml}
        </div>
    `;
    
    document.getElementById('bookCardDetail').innerHTML = html;
    showPage('book-card');
}

// Взять книгу
function takeBook(bookId) {
    const book = booksData.find(b => b.id === bookId);
    if (book && book.status === 'available') {
        book.status = 'taken';
        userData.takenBooks.push(bookId);
        showNotification(`Вы взяли книгу "${book.title}"`, 'success');
        renderCatalog();
        renderAccount();
        if (currentBookId === bookId) {
            showBookCard(bookId);
        }
    }
}

// Вернуть книгу
function returnBook(bookId) {
    const book = booksData.find(b => b.id === bookId);
    if (book && book.status === 'taken') {
        book.status = 'available';
        userData.takenBooks = userData.takenBooks.filter(id => id !== bookId);
        userData.history.push(bookId);
        showNotification(`Вы вернули книгу "${book.title}"`, 'success');
        renderCatalog();
        renderAccount();
    }
}

// Забронировать книгу
function reserveBook(bookId) {
    const book = booksData.find(b => b.id === bookId);
    if (book && book.status === 'available') {
        book.status = 'reserved';
        userData.reservedBooks.push(bookId);
        showNotification(`Вы забронировали книгу "${book.title}"`, 'success');
        renderCatalog();
        renderAccount();
        if (currentBookId === bookId) {
            showBookCard(bookId);
        }
    }
}

// Отображение личного кабинета
function renderAccount() {
    renderTakenBooks();
    renderReservedBooks();
    renderHistory();
}

function renderTakenBooks() {
    const container = document.getElementById('takenBooks');
    const books = booksData.filter(b => userData.takenBooks.includes(b.id));
    
    if (books.length === 0) {
        container.innerHTML = '<p style="padding: 1rem; color: #888;">У вас нет выданных книг</p>';
        return;
    }
    
    container.innerHTML = books.map(book => `
        <div class="book-card">
            <div class="book-title">${book.title}</div>
            <div class="book-author">${book.author}</div>
            <div class="book-actions">
                <button onclick="returnBook(${book.id})" class="btn btn-success">Вернуть</button>
            </div>
        </div>
    `).join('');
}

function renderReservedBooks() {
    const container = document.getElementById('reservedBooks');
    const books = booksData.filter(b => userData.reservedBooks.includes(b.id));
    
    if (books.length === 0) {
        container.innerHTML = '<p style="padding: 1rem; color: #888;">У вас нет забронированных книг</p>';
        return;
    }
    
    container.innerHTML = books.map(book => `
        <div class="book-card">
            <div class="book-title">${book.title}</div>
            <div class="book-author">${book.author}</div>
            <div class="book-actions">
                <button onclick="showNotification('Бронь активна', 'success')" class="btn btn-secondary">Бронь активна</button>
            </div>
        </div>
    `).join('');
}

function renderHistory() {
    const container = document.getElementById('historyBooks');
    const books = booksData.filter(b => userData.history.includes(b.id));
    
    if (books.length === 0) {
        container.innerHTML = '<p style="padding: 1rem; color: #888;">История пуста</p>';
        return;
    }
    
    container.innerHTML = books.map(book => `
        <div class="book-card">
            <div class="book-title">${book.title}</div>
            <div class="book-author">${book.author}</div>
            <div class="book-year">Год: ${book.year}</div>
        </div>
    `).join('');
}

// Переключение табов в личном кабинете
function showTab(tabName) {
    // Убрать активность со всех табов
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // Активировать нужный таб
    event.target.classList.add('active');
    document.getElementById(`tab-${tabName}`).classList.add('active');
}

// Уведомления
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}