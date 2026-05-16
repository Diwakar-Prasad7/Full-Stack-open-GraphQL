import { ALL_BOOKS } from "../queries"
import { useQuery } from '@apollo/client/react'
import { useState } from "react"

const Books = (props) => {

  const [selectedGenre, setSelectedGenre] = useState(null)
  const { data, error, loading } = useQuery(ALL_BOOKS, {
    variables: {
      genre: selectedGenre,
    }
  })

  const { data: allData } = useQuery(ALL_BOOKS, {
    variables: { genre: null }
  })

  if (!props.show) {
    return null
  }

  if (error) {
    return <div>Error:</div>
  }

  if (loading || !allData) {
    return <div>Loading...</div>
  }
  
  const books = data.allBooks
  
  const genres = allData
    ? [...new Set(allData.allBooks.flatMap(b => b.genres))]
    : []

  return (
    <div>
      <h2>books</h2>

      {selectedGenre && (
        <div>
          in genre { selectedGenre }
        </div>
      )}

      <table>
        <tbody>
          <tr>
            <th></th>
            <th>author</th>
            <th>published</th>
          </tr>
          {books.map((a) => (
            <tr key={a.id}>
              <td>{a.title}</td>
              <td>{a.author.name}</td>
              <td>{a.published}</td>
            </tr>
          ))}
        </tbody>
      </table> 

      <div>
        {genres.map((genre) => (
          <button key={genre} onClick={() => setSelectedGenre(genre)}>{genre}</button>
        ))}
        <button onClick={() => setSelectedGenre(null)}>all genres</button>
      </div>
    </div>
  )
}

export default Books
