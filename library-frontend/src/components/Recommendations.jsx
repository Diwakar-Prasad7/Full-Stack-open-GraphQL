import { LOGGEDIN_USER, ALL_BOOKS } from '../queries'
import { useQuery } from '@apollo/client/react'

const Recommendations = (props) => {
  const userQuery = useQuery(LOGGEDIN_USER, {
    skip: !props.show
  })

  const user = userQuery.data?.me
  const favoriteGenre = user?.favoriteGenre

  const booksQuery = useQuery(ALL_BOOKS, {
    variables: { genre: favoriteGenre },
    skip: !favoriteGenre || !props.show
  })

  if (!props.show) return null

  if (userQuery.loading) {
    return <div>Loading...</div>
  }

  if (favoriteGenre && booksQuery.loading) {
    return <div>Loading...</div>
  }

  if (userQuery.error || booksQuery.error) {
    return <div>Error</div>
  }

  if (!user) {
    return <div>Please log in first</div>
  }

  const books = booksQuery.data?.allBooks || []

  return (
    <div>
      <h2>recommendations</h2>

      <p>
        books in your favorite genre <b>{favoriteGenre}</b>
      </p>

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
    </div>
  )
}

export default Recommendations