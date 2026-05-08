import { ALL_BOOKS } from "../queries"
import { useQuery } from '@apollo/client/react'

const Books = (props) => {

  const { data, error, loading } = useQuery(ALL_BOOKS)

  if (!props.show) {
    return null
  }

  if (error) {
    return <div>Error:</div>
  }

  if (loading) {
    return <div>Loading...</div>
  }
  const books = data.allBooks

  return (
    <div>
      <h2>books</h2>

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
              <td>{a.author}</td>
              <td>{a.published}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Books
