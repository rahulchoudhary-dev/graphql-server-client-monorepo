import { gql } from "apollo-server-express";

export const authTypeDefs = gql`
  enum Role {
    ADMIN
    USER
  }

  type User {
    id: ID!
    name: String!
    email: String!
    role: Role!
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  input SignupInput {
    name: String!
    email: String!
    password: String!
    role: Role = USER # Default role is USER
  }

  input SigninInput {
    email: String!
    password: String!
  }

  type Query {
    me: User
  }

  type Mutation {
    signup(input: SignupInput!): AuthPayload!
    signin(input: SigninInput!): AuthPayload!
  }
`;
