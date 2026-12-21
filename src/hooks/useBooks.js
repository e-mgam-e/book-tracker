import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getBooks, saveBooks } from '../services/storage.js'

export const useBooks = () => useQuery({ queryKey: ['books'], queryFn: getBooks })

export const useUpdateBooks = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (change) => saveBooks(change(getBooks())),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['books'] }),
  })
}
