# 🚀 Backend Server – Setup & Run Guide

This project contains the backend GraphQL server.
Follow the steps below to install dependencies and start the server.

---

## 📦 Installation

Run the following command to install all required dependencies:

```bash
npm install -f
```

The `-f` flag forces installation even if there are dependency conflicts.

---

## ▶️ Start the Server

To start the development server:

```bash
npm start
```

This will:

- Start the GraphQL backend
- Load all schema & resolvers
- Begin listening on the configured port (default: **4000**)

---

## 🛠 Project Structure (Basic)

```
/graphql-backend
│--
│   schema/
│   resolvers/
│   auth/
│   config/
│   server.js
│
│   package.json
│   README.md
```

---

## 📡 GraphQL Playground

Once running, open:

```
http://localhost:4000/graphql
```

Use this to test queries like:

```graphql
query {
  me {
    id
    name
    email
    role
  }
}
```

---

If you want, I can also add **env examples**, **API usage**, or **Docker instructions**.

---

# 📘 **Employee Service – GraphQL API Documentation**

This document explains how to use all **Queries** and **Mutations** for the Employee GraphQL API.

## It also includes **how to pass `user` in context**, **Sample cURL**, and **GraphQL playground examples**.

# 🚀 **1. Overview**

The Employee API allows you to:

- Add employees
- Update employees
- Delete employees
- Fetch all employees
- Fetch an employee by ID

Access is controlled using `requireRole(user, ROLES.ADMIN)`.

So the **resolver receives the logged-in user like this:**

```js
const server = new ApolloServer({
  typeDefs,
  resolvers,
  context: ({ req }) => {
    // Example: user extracted from JWT token
    const user = req.user;
    return { user };
  },
});
```

Then in your resolvers:

```js
addEmployee: (_, { input }, { user }) => {
  requireRole(user, ROLES.ADMIN);
  ...
}
```

---

# 📦 **2. GraphQL Types**

### **Employee Type**

```graphql
type Employee {
  id: ID!
  name: String!
  age: Int
  subjects: [String]
}
```

### **EmployeeInput**

```graphql
input EmployeeInput {
  name: String!
  age: Int
}
```

---

# 📚 **3. Queries**

## ✅ **Get all employees**

### Query

```graphql
query {
  getEmployees {
    id
    name
    age
  }
}
```

### Response Example

```json
[
  {
    "id": "1",
    "name": "John",
    "age": 20,
    "subjects": ["Math", "Science"]
  }
]
```

---

## ✅ **Get one employee by ID**

### Query

```graphql
query {
  employee(id: "3") {
    id
    name
    age
  }
}
```

---

# ✏️ **4. Mutations**

## 🟢 **Add Employee**

### Mutation

```graphql
mutation {
  addEmployee(input: { name: "Alice James", age: 21 }) {
    id
    name
  }
}
```

---

## 🟡 **Update Employee**

### Mutation (Correct Syntax)

```graphql
mutation {
  updateEmployee(id: "11", input: { name: "John Carter 2" }) {
    id
    name
    age
    class
  }
}
```

---

## 🔴 **Delete Employee**

### Mutation

```graphql
mutation {
  deleteEmployee(id: "5") {
    id
    name
  }
}
```

---

# 🔐 **5. Passing User in Context (Auth)**

Your frontend must send JWT token or custom header:

### Example header:

```
Authorization: Bearer <your_token>
```

### Then in Apollo Server:

```js
context: ({ req }) => {
  const token = req.headers.authorization?.split(" ")[1];
  const user = verifyToken(token); // decode JWT
  return { user };
};
```

### Resolver usage:

```js
addEmployee: (_, { input }, { user }) => {
  requireRole(user, ROLES.ADMIN);

  const newEmployee = {
    id: String(employeesData.length + 1),
    ...input,
  };

  employeesData.push(newEmployee);
  return newEmployee;
};
```
