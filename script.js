const addButton = document.querySelector('.add-button');
const form = document.getElementById('bookForm');
const display = document.getElementById('display');
const formContainer = document.querySelector('.form');

const library = [];

function Book(name, author, pages, read) {
  this.name = name;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.id = crypto.randomUUID();
}

function addBookToLibrary(name, author, pages, read) {
  const newbook = new Book(name, author, pages, read);
  library.push(newbook);
  renderLibrary();
}

function renderLibrary() {
  display.innerHTML = "";
  library.forEach(book => {
    const div = document.createElement("div");
    div.innerHTML = `
      <strong>${book.name}</strong><br>
      Author: ${book.author}<br>
      Pages: ${book.pages}<br>
      Read: <span class="${book.read ? 'read-true' : 'read-false'}">${book.read}</span>
    `;
    display.appendChild(div);
  });
}

addButton.addEventListener('click', () => {
  if (formContainer.style.display === "" || formContainer.style.display === "none") {
    formContainer.style.display = "block";
  } else {
    formContainer.style.display = "none";
  }
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = form.elements["book"].value;
  const author = form.elements["author"].value;
  const pages = form.elements["number-of-pages"].value;
  const read = form.elements["read"].checked;

  addBookToLibrary(title, author, pages, read);
  form.reset();
});


