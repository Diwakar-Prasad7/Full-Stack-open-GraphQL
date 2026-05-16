import { useState } from 'react'
import { useMutation } from '@apollo/client/react'
import { LOGIN } from '../queries'

const LoginForm = (props) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const [ login ] = useMutation(LOGIN, {
    onError: () => {
      setErrorMessage('Login Failed'),
      setTimeout(() => {
        setErrorMessage('')
      }, 5000);
    },
    
    onCompleted: (data) => {
      const token = data.login.value
      props.setToken(token)
      localStorage.setItem('library-user-token', token)

      props.setPage('books')
    },
  })

  if (!props.show) {
    return null
  }


  const submit = (event) => {
    event.preventDefault()
    login({ variables: { username, password } })
  }

  return (
    <div>
      <form onSubmit={submit}>
        <div>
          {errorMessage && (
            <div>{errorMessage}</div>
          )}
          <label>
          username <input
            value={username}
            onChange={({ target }) => setUsername(target.value)}
          />
          </label>
        </div>
        <div>
          <label>
          password <input
            type='password'
            value={password}
            onChange={({ target }) => setPassword(target.value)}
          />
          </label>
        </div>
        <button type='submit'>login</button>
      </form>
    </div>
  )
}

export default LoginForm