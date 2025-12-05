import { gql } from "apollo-server-express";

export const employeeTypeDefs = gql`
  type Employee {
    id: ID!
    name: String!
    age: Int!
    class: String!
    subjects: [String!]!
    attendance: Int!
    role: String!
  }

  input EmployeeInput {
    name: String
    age: Int
    class: String
    subjects: [String!]
    attendance: Int
  }

  type Query {
    getEmployees(
      search: String
      page: Int
      limit: Int
      sortBy: String
      sortOrder: String
    ): [Employee]

    getEmployee(id: ID!): Employee
  }

  type Mutation {
    addEmployee(input: EmployeeInput!): Employee
    updateEmployee(id: ID!, input: EmployeeInput!): Employee
    deleteEmployee(id: ID!): Employee
  }
`;
