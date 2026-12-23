export const load = (key, fallback) => JSON.parse(localStorage.getItem(key)) ?? fallback

export const save = (key, value) => localStorage.setItem(key, JSON.stringify(value))

export const getBooks = () => load('books', [])

export const saveBooks = (books) => save('books', books)
