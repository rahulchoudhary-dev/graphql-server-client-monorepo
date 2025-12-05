import { gql } from "@apollo/client";

export const GET_EMPLOYEES = gql`
  query GetEmployees(
    $search: String
    $page: Int
    $limit: Int
    $sortBy: String
    $sortOrder: String
  ) {
    getEmployees(
      search: $search
      page: $page
      limit: $limit
      sortBy: $sortBy
      sortOrder: $sortOrder
    ) {
      id
      name
      age
      class
      subjects
    }
  }
`;
