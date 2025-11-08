import { gql } from '@apollo/client'

export const LOGIN = gql`
mutation($email:String!, $password:String!){
  login(input:{email:$email,password:$password}) {
    token
    user { id email }
    errors
  }
}`

export const GET_PROJECTS = gql`
query {
  projects { id title description }
}`