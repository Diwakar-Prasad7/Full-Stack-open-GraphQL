import { useState } from 'react'
import { CREATE_BOOK, ALL_BOOKS, ALL_AUTHORS } from '../queries'
import { useMutation } from '@apollo/client/react'

const NewBook = (props) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [published, setPublished] = useState('')
  const [genre, setGenre] = useState('')
  const [genres, setGenres] = useState([])

  const [createBook] = useMutation(CREATE_BOOK, {
    refetchQueries: [
      { query: ALL_BOOKS, variables: { genre: null } },
      { query: ALL_AUTHORS }
    ],

    update: (cache, { data }) => {
      const addedBook = data.addBook

      // update genre-specific caches
      addedBook.genres.forEach((genre) => {
        cache.updateQuery(
          {
            query: ALL_BOOKS,
            variables: { genre }
          },
          (existing) => {
            if (!existing) return null

            return {
              allBooks: existing.allBooks.concat(addedBook),
            }
          }
        )
      })
    }
  })
  
  if (!props.show) {
    return null
  }

  const submit = async (event) => {
    event.preventDefault()

    await createBook({
    variables: {
      title,
      author,
      published: Number(published),
      genres,
    },
  })
    console.log('add book...')

    setTitle('')
    setPublished('')
    setAuthor('')
    setGenres([])
    setGenre('')
  }

  const addGenre = () => {
    setGenres(genres.concat(genre))
    setGenre('')
  }

  return (
    <div>
      <form onSubmit={submit}>
        <div>
          <label>
          title
          <input
            value={title}
            onChange={({ target }) => setTitle(target.value)}
          />
          </label>
        </div>
        <div>
          <label>
          author
          <input
            value={author}
            onChange={({ target }) => setAuthor(target.value)}
          />
          </label>
        </div>
        <div>
          <label>
          published
          <input
            type="number"
            value={published}
            onChange={({ target }) => setPublished(target.value)}
          />
          </label>
        </div>
        <div>
          <label>
          <input
            value={genre}
            onChange={({ target }) => setGenre(target.value)}
          />
          </label>
          <button onClick={addGenre} type="button">
            add genre
          </button>
        </div>
        <div>genres: {genres.join(' ')}</div>
        <button type="submit">create book</button>
      </form>
    </div>
  )
}

export default NewBook
