const STORAGE_KEY = "BOOKSHELF_APP";
let books = [];

function isStorageAvailable() {
  if (typeof Storage === "undefined") {
    alert("Browser kamu tidak mendukung local storage!");
    return false;
  }
  return true;
}

function saveBooks() {
  if (isStorageAvailable()) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  }
}

function loadBooks() {
  const storedData = localStorage.getItem(STORAGE_KEY);
  if (storedData) {
    books = JSON.parse(storedData);
  }
}

function createBookElement(book) {
  const title = document.createElement("h3");
  title.dataset.testid = "bookItemTitle";
  title.textContent = book.title;

  const author = document.createElement("p");
  author.dataset.testid = "bookItemAuthor";
  author.textContent = `Penulis: ${book.author}`;

  const year = document.createElement("p");
  year.dataset.testid = "bookItemYear";
  year.textContent = `Tahun: ${book.year}`;

  const buttonContainer = document.createElement("div");

  const toggleButton = document.createElement("button");
  toggleButton.dataset.testid = "bookItemIsCompleteButton";
  toggleButton.textContent = book.isComplete
    ? "Belum selesai dibaca"
    : "Selesai dibaca";
  toggleButton.addEventListener("click", () => {
    book.isComplete = !book.isComplete;
    saveBooks();
    renderBooks();
  });

  const deleteButton = document.createElement("button");
  deleteButton.dataset.testid = "bookItemDeleteButton";
  deleteButton.textContent = "Hapus Buku";
  deleteButton.addEventListener("click", () => {
    const confirmDelete = confirm("Yakin ingin menghapus buku ini?");
    if (confirmDelete) {
      books = books.filter((b) => b.id !== book.id);
      saveBooks();
      renderBooks();
    }
  });

  const editButton = document.createElement("button");
  editButton.dataset.testid = "bookItemEditButton";
  editButton.textContent = "Edit Buku";
  editButton.addEventListener("click", () => editBook(book.id));

  buttonContainer.append(toggleButton, deleteButton, editButton);

  const container = document.createElement("div");
  container.dataset.bookid = book.id;
  container.dataset.testid = "bookItem";
  container.append(title, author, year, buttonContainer);

  return container;
}

function renderBooks(filter = "") {
  const incompleteList = document.getElementById("incompleteBookList");
  const completeList = document.getElementById("completeBookList");
  incompleteList.innerHTML = "";
  completeList.innerHTML = "";

  books
    .filter((book) => book.title.toLowerCase().includes(filter.toLowerCase()))
    .forEach((book) => {
      const element = createBookElement(book);
      if (book.isComplete) {
        completeList.append(element);
      } else {
        incompleteList.append(element);
      }
    });
}

function addBook(title, author, year, isComplete) {
  const newBook = {
    id: +new Date(),
    title,
    author,
    year: Number(year),
    isComplete,
  };
  books.push(newBook);
  saveBooks();
  renderBooks();
}

function editBook(id) {
  const book = books.find((b) => b.id === id);
  if (!book) return;

  const newTitle = prompt("Judul baru:", book.title);
  const newAuthor = prompt("Penulis baru:", book.author);
  const newYear = prompt("Tahun baru:", book.year);

  if (newTitle && newAuthor && newYear) {
    book.title = newTitle;
    book.author = newAuthor;
    book.year = Number(newYear);
    saveBooks();
    renderBooks();
  }
}

document.getElementById("bookForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("bookFormTitle").value;
  const author = document.getElementById("bookFormAuthor").value;
  const year = document.getElementById("bookFormYear").value;
  const isComplete = document.getElementById("bookFormIsComplete").checked;

  addBook(title, author, year, isComplete);
  e.target.reset();
});

document.getElementById("searchBook").addEventListener("submit", (e) => {
  e.preventDefault();
  const searchTitle = document
    .getElementById("searchBookTitle")
    .value.trim()
    .toLowerCase();
  renderBooks(searchTitle);
});

window.addEventListener("DOMContentLoaded", () => {
  loadBooks();
  renderBooks();
});
