"use client";

import { TableHeader } from "@/components/TableHeader";
import { EMPLOYEE_TABLE_COLUMNS } from "@/constants";
import { DeleteButton, EditButton, ViewButton } from "./ActionButtons";
import { isAdmin } from "@/lib/utils";
import { Employee } from "@/types/employee";

interface EmployeeTableProps {
  employees: Employee[];
  isLoading: boolean;
  isError: boolean;
  onEdit: (employee: Employee) => void;
  onView?: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
}

export default function EmployeeTable({
  employees,
  isLoading,
  isError,
  onEdit,
  onView,
  onDelete,
}: EmployeeTableProps) {
  const isAdminUser = isAdmin();

  return (
    <div className="w-full">
      <div className="overflow-x-auto">
        <table className="w-full">
          <TableHeader columns={EMPLOYEE_TABLE_COLUMNS} />

          <tbody>
            {/* ---------- LOADING ---------- */}
            {isLoading && (
              <tr>
                <td colSpan={EMPLOYEE_TABLE_COLUMNS.length} className="py-8 text-center">
                  <div className="animate-pulse text-sm text-muted-foreground">
                    Loading employees...
                  </div>
                </td>
              </tr>
            )}

            {/* ---------- ERROR ---------- */}
            {isError && (
              <tr>
                <td colSpan={EMPLOYEE_TABLE_COLUMNS.length} className="py-8 text-center text-red-500">
                  Failed to load employees. Please try again.
                </td>
              </tr>
            )}

            {/* ---------- NO DATA ---------- */}
            {!isLoading && !isError && employees.length === 0 && (
              <tr>
                <td colSpan={EMPLOYEE_TABLE_COLUMNS.length} className="py-8 text-center text-muted-foreground">
                  No employees found.
                </td>
              </tr>
            )}

            {/* ---------- EMPLOYEE LIST ---------- */}
            {!isLoading &&
              !isError &&
              employees.map((emp) => (
                <tr
                  key={emp.id}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <td className="py-4 px-4">{emp.id || "N/A"}</td>

                  <td className="py-4 px-4 text-sm text-muted-foreground">
                    {emp.name || "N/A"}
                  </td>

                  <td className="py-4 px-4 text-sm text-muted-foreground">
                    {emp.class || "N/A"}
                  </td>

                  <td className="py-4 px-4 text-sm text-muted-foreground">
                    {emp.age || "N/A"}
                  </td>

                  <td className="py-4 px-4">
                    <ul className="text-sm text-muted-foreground list-disc list-inside">
                      {emp.subjects?.length
                        ? emp.subjects.map((subject: string) => (
                            <li key={subject}>{subject}</li>
                          ))
                        : "N/A"}
                    </ul>
                  </td>

                  <td className="py-4 px-4 flex items-center justify-center gap-2">
                    <ViewButton onClick={() => onView?.(emp)} />
                    {isAdminUser && (
                      <>
                        <EditButton onClick={() => onEdit?.(emp)} />
                        <DeleteButton onDelete={() => onDelete(emp)} />
                      </>
                    )}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
