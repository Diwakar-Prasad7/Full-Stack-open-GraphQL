import { gql } from '@apollo/client'

export const ALL_AUTHORS = gql`
query {
    allAuthors {
        name
        bookCount
        born
        id
    }
}`

export const ALL_BOOKS = gql`
query allBooks($genre: String, $author: String){
    allBooks(genre: $genre, author: $author) {
        title
        published
        author {
          name
        }
        id
        genres
    }
}`

export const LOGGEDIN_USER = gql`
query {
  me{
    username
    favoriteGenre
    id
  }
}`

export const CREATE_BOOK = gql`
  mutation createBook(
    $title: String!
    $published: Int!
    $author: String!
    $genres: [String!]!
  ) {
    addBook(
      title: $title
      published: $published
      author: $author
      genres: $genres
    ) {
      id
      title
      published
      genres
      author {
        name
      }
    }
  }
`

export const EDIT_AUTHOR = gql`
mutation edit_Author($name: String!, $setBornTo: Int!) {
  editAuthor(name: $name, setBornTo: $setBornTo) {
    name
    bookCount
    born
    id
  }
}`

export const LOGIN = gql`
mutation login($username: String!, $password: String!) {
  login(username: $username, password: $password) {
    value
  }
}`

export const BOOK_ADDED = gql`
  subscription {
    bookAdded {
      title
        published
        author {
          name
        }
        id
        genres
    }
  }`