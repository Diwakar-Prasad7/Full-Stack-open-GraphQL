import { ALL_AUTHORS, EDIT_AUTHOR } from "../queries"
import { useQuery, useMutation } from '@apollo/client/react'
import { useState } from "react"

const Authors = (props) => {
  const [name, setName] = useState('')
  const [born, setBorn] = useState('')

  const [changeBorn] = useMutation(EDIT_AUTHOR, {
    onCompleted: (data) => {
      if (!data.editAumber) {
        console.log('error')
      }
    }
  })


  const { loading, error, data } = useQuery(ALL_AUTHORS)

  if (!props.show) {
    return null
  }

  if (loading) {
    return <div>Loading...</div>
  }

  if (error) {
    console.log(error)
    return <div>Error:</div>
  }
  
  const authors = data.allAuthors

  
  const submit = async(event) => {
    event.preventDefault()
    await changeBorn({variables: { name, setBornTo: Number(born)}})

    console.log('edit')
    setName('')
    setBorn('')
  }

  return (
    <div>
      <div>
        <h2>authors</h2>
        <table>
          <tbody>
            <tr>
              <th></th>
              <th>born</th>
              <th>books</th>
            </tr>
            {authors.map((a) => (
              <tr key={a.id}>
                <td>{a.name}</td>
                <td>{a.born}</td>
                <td>{a.bookCount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {props.token && (
      <div>
        <h2>Set birthyear-</h2>
        <form onSubmit={submit}>
          {/* <div>name <input type="text" value={name} onChange={({target}) => setName(target.value)} /></div> */}
          <div>
            <label>
            name{" "}
            <select name="name" value={name} onChange={({ target }) => setName(target.value)}>
              <option value="">select author</option>
              {authors.map(a => (
                <option key={a.id} value={a.name}>
                  {a.name}
                </option>
              ))}
            </select>
            </label>
          </div>
          <div>
            <label>born <input type="number" value={born} onChange={({target}) => setBorn(target.value)} />
            </label>
            </div>
          <button type="submit">update author</button>
        </form>
      </div>
      )}
    </div>
  )
}

export default Authors
