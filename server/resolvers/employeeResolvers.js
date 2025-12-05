import { requireRole } from "../auth/auth.js";
import { ROLES } from "../auth/roles.js";
import { employeesData } from "../db/emplyeesData.js";
console.log("employeesData", employeesData);
export const employeeResolvers = {
  Query: {
    getEmployees: (
      _,
      { search, page = 1, limit = 25, sortBy = "name", sortOrder = "asc" }
    ) => {
      let list = [...employeesData];

      if (search) {
        list = list.filter((e) =>
          e.name.toLowerCase().includes(search.toLowerCase())
        );
      }

      list = list.sort((a, b) => {
        if (sortOrder === "desc") {
          return a[sortBy] < b[sortBy] ? 1 : -1;
        }
        return a[sortBy] > b[sortBy] ? 1 : -1;
      });

      const start = (page - 1) * limit;
      const end = start + limit;
      return list.slice(start, end);
    },

    getEmployee: (_, { id }) => employeesData.find((e) => e.id === id),
  },

  Mutation: {
    addEmployee: (_, { input }, { user }) => {
      // requireRole(user, ROLES.ADMIN);

      const newEmployee = {
        id: String(employeesData.length + 1),
        ...input,
      };

      employeesData.push(newEmployee);
      return newEmployee;
    },

    updateEmployee: (_, { id, input }, { user }) => {
      const index = employeesData.findIndex((e) => e.id === id);
      if (index === -1) throw new Error("Employee not found");

      employeesData[index] = { ...employeesData[index], ...input };
      return employeesData[index];
    },
    deleteEmployee: (_, { id }, { user }) => {
      // requireRole(user, ROLES.ADMIN);

      const index = employeesData.findIndex((e) => e.id === id);
      if (index === -1) throw new Error("Employee not found");

      const [deletedEmployee] = employeesData.splice(index, 1);
      return deletedEmployee;
    },
  },
};
