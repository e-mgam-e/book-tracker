import { useQuery } from '@tanstack/react-query'
import { searchBooks } from '../services/openLibrary.js'

export const useBookSearch = (title) =>
  useQuery({
    queryKey: ['search', title],
    queryFn: () => searchBooks(title),
    enabled: title !== '',
  })
