export const searchBooks = async (title) => {
  const params = new URLSearchParams({
    title,
    limit: 5,
    fields: 'key,title,author_name,cover_i,number_of_pages_median',
  })
  const response = await fetch(`https://openlibrary.org/search.json?${params}`)

  if (!response.ok) {
    throw new Error('Ошибка поиска')
  }

  const data = await response.json()

  return data.docs.map((doc) => ({
    id: doc.key,
    title: doc.title,
    author: doc.author_name?.join(', ') ?? 'Автор неизвестен',
    cover: doc.cover_i ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg` : '',
    totalPages: doc.number_of_pages_median ?? 0,
  }))
}
