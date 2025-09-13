const chikenLibrary = []
const container = document.getElementById("Container")

function Book(title, author, pages, id) {
    this.name = title
    this.author = author
    this.pages = pages
    this.id = id;
}

function addBookToLibrary(title, author, pages) {
    const randomId = crypto.randomUUID()
    const newBook = new Book(title,author,pages,randomId) 
    chikenLibrary.push(newBook)
}

addBookToLibrary("Kiko Gooning", "Meowers", 101)
addBookToLibrary("Kaka Femboy Arc", "Bolev98", 67)

chikenLibrary.forEach((book) => {
    const card = document.createElement("div")
    card.classList.add("Card")
    container.appendChild(card)
})