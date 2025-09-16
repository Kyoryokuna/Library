const modalBtn = document.getElementById("modalBtn")
const closeModal = document.getElementById("closeModal")
const modal = document.getElementById("modal")
const chikenLibrary = []
const container = document.getElementById("container")

modalBtn.addEventListener("click", () => {
    modal.showModal()
})

closeModal.addEventListener("click", (event) => {
    event.preventDefault
    modal.close()
})

function Book(title, author, pages, id) {
    this.name = title
    this.author = author
    this.pages = pages
    this.id = id;
}

function addBookToLibrary(title, author, pages) {
    const randomId = crypto.randomUUID()
    const newBook = new Book(title,author,pages,randomId) 
    chikenLibrary.push(randomId)
}

addBookToLibrary("Kiko Gooning", "Meowers", 101)
addBookToLibrary("Kaka Femboy Arc", "Bolev98", 67)

chikenLibrary.forEach((book) => {
    const card = document.createElement("div")
    const title = document.createElement("h1")
    const author = document.createElement("h3")
    const pages = document.createElement("p")
    const remove = document.createElement("button")
    card.classList.add("card")
    remove.classList.add("remove")
    container.appendChild(card)
    card.appendChild(title)
    card.appendChild(author)
    card.appendChild(pages)
    card.appendChild(remove)

    remove.addEventListener("click", () => {
        container.remove(card)
        chikenLibrary.find()
    })
})