import { TableHeaderColumn } from "@/components/TableHeader";

export const APP_NAME = "EmployeePortal";

export const ROLES = {
  user: "USER",
  admin: "ADMIN",
};

export const ROLE_OPTIONS = [
  { label: "User", value: ROLES.user },
  { label: "Admin", value: ROLES.admin },
];

export const EMPLOYEE_TABLE_COLUMNS: TableHeaderColumn[] = [
  { label: "ID", align: "left" },
  { label: "Name", align: "left" },
  { label: "Class", align: "left" },
  { label: "Age", align: "left" },
  { label: "Expertise", align: "left" },
  { label: "Actions", align: "right" },
];

export const PAGES = {
  signup: "/signup",
  signin: "/signin",
  dashboard: "/dashboard"
}
