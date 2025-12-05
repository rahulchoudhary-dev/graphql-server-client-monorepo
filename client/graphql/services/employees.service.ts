"use client";

import { useQuery, useMutation } from "@apollo/client";
import { GET_EMPLOYEES } from "../queries/employee.queries";
import {
  ADD_EMPLOYEE_MUTATION,
  UPDATE_EMPLOYEE_MUTATION,
  DELETE_EMPLOYEE_MUTATION,
} from "../mutations/employee.mutations";

export const useGetEmployees = (
  variables: {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: string;
  } = {}
) => {
  return useQuery(GET_EMPLOYEES, {
    variables,
    fetchPolicy: "cache-and-network",
  });
};

export const useAddEmployee = () => {
  return useMutation(ADD_EMPLOYEE_MUTATION, {
    refetchQueries: [{ query: GET_EMPLOYEES }],
  });
};

export const useUpdateEmployee = () => {
  return useMutation(UPDATE_EMPLOYEE_MUTATION, {
    refetchQueries: [{ query: GET_EMPLOYEES }],
  });
};

export const useDeleteEmployee = () => {
  return useMutation(DELETE_EMPLOYEE_MUTATION, {
    refetchQueries: [{ query: GET_EMPLOYEES }],
  });
};
