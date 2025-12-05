# Employee Management System

A web application for managing employee data, providing separate access levels for **Admin** and **User** roles.  
The system supports viewing, adding, updating, and deleting employee records with advanced features like **pagination**, **search**, **sorting**, and multiple view modes (**table** and **card**).

---

## Table of Contents

- [Features](#features)
- [User Roles](#user-roles)
- [Functionalities](#functionalities)
- [Technologies Used](#technologies-used)
- [Installation](#installation)

---

## Features

- **Role-based Access:** Admin and User with different permissions.

### Employee Management

- **Admin:** Full CRUD (Create, Read, Update, Delete) operations.
- **User:** Read-only access.

### Search & Filter

- Search employees by **name**.

### Sorting & Ordering

- Sort employee data in **ascending** or **descending** order.

### Pagination

- Efficient handling of large datasets with page navigation.

### Multiple Views

- **Table View:** Tabular format with all employee details.
- **Card View:** Card-based format for a compact overview.

### Authentication

- Secure **login** and **signup** for users using **JWT**.

---

## User Roles

### Admin

- Full access to all functionalities.
- Can **create**, **update**, **delete**, and **view** employees.
- Can toggle between **table** and **card** views.

### User

- Can only **view** employee details.
- Limited access: cannot create, update, or delete employees.
- Can use **search**, **sort**, and **pagination** features.

---

## Functionalities

### Employee CRUD Operations (Admin Only)

- **Create:** Add new employees with details like Name, Age, Class, and Expertise.
- **Read:** View employee details in table or card format.
- **Update:** Edit employee information.
- **Delete:** Remove employee records from the system.

### Search, Sort, and Pagination

- **Search:** Live search employees by name or other fields.
- **Sort:** Ascending/descending sorting on any column.
- **Pagination:** Navigate through large datasets efficiently.

### Multiple Views

- **Table View:** Detailed view of all employee information.
- **Card View:** Compact, user-friendly view of employee profiles.

---

## Technologies Used

- **Frontend:** Next.js, HTML, CSS/SCSS, ShadCN UI components
- **State Management:** React Query, Formik
- **Icons:** Lucide-react
- **Backend:** Node.js / GraphQL
- **Authentication:** JWT
- **Styling:** Tailwind CSS

---

## Installation

Follow the steps below to set up and run the project locally:

### 1. Clone the Repository

```sh
git clone <your-repo-url>
cd <project-folder>
```

### 2. Install Dependencies

```sh
npm install
```

---

## Start the Server

After installing dependencies, start the development server using:

```sh
npm run dev
```

The application will start on:

```
http://localhost:3000
```

---
