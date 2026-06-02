import { ALL_BOOKS, ALL_AUTHORS } from '../queries'

export const updateBookCache = (cache, addedBook) => {
  
  const updateBooksQuery = (variables) => {
    cache.updateQuery({ query: ALL_BOOKS, variables }, (existing) => {
      
      if (!existing) return null

      
      const bookExists = existing.allBooks.some(
        (book) => book.id === addedBook.id
      )

      if (bookExists) {
        return existing
      }

    
      return {
        allBooks: existing.allBooks.concat(addedBook),
      }
    })
  }

  
  updateBooksQuery({ genre: null })

  if (addedBook.genres) {
    addedBook.genres.forEach((genre) => {
      updateBooksQuery({ genre })
    })
  }

  
  cache.updateQuery({ query: ALL_AUTHORS }, (existing) => {
    if (!existing) return null

    const authorExists = existing.allAuthors.find(
      (a) => a.name === addedBook.author.name
    )

    if (authorExists) {
    
      return {
        allAuthors: existing.allAuthors.map((a) =>
          a.name === addedBook.author.name
            ? { ...a, bookCount: a.bookCount + 1 }
            : a
        ),
      }
    } else {
     
      const newAuthor = {
        name: addedBook.author.name,
        id: addedBook.author.id || Math.random().toString(), // fallback if ID isn't returned
        born: null, 
        bookCount: 1,
        __typename: 'Author'
      }
      return {
        allAuthors: existing.allAuthors.concat(newAuthor),
      }
    }
  })
}