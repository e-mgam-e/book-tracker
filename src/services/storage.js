const KEY = 'books'

export const getBooks = () => JSON.parse(localStorage.getItem(KEY)) ?? []

export const saveBooks = (books) => localStorage.setItem(KEY, JSON.stringify(books))
