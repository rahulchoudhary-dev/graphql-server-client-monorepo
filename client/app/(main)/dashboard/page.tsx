"use client";

import { useShowError, useShowSuccess } from "@/app/toastProvider";
import ConfirmDeleteDialog from "@/components/ConfirmDeleteDialog";
import EmployeeActionDialog from "@/components/EmployeeActionDialog";
import EmployeeTable from "@/components/EmployeesTableSection";
import EmployeesCardsSection from "@/components/EmployeesCardsSection";
import PaginationComponent from "@/components/Pagination";
import { SectionCards } from "@/components/SectionCards";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  useDeleteEmployee,
  useGetEmployees,
} from "@/graphql/services/employees.service";
import { isAdmin } from "@/lib/utils";
import { useState } from "react";
import { LayoutGrid, Table } from "lucide-react";
import type { Employee } from "@/types/employee"; //

export default function DashboardPage() {
  const showSuccess = useShowSuccess();
  const showError = useShowError();
  const [deleteEmployee] = useDeleteEmployee();

  // -------- Dialog State --------
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<"create" | "view" | "edit">(
    "create"
  );

  const [dialogData, setDialogData] = useState<Employee | null>(null);

  // -------- Delete State --------
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null
  );

  // -------- Filters --------
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");

  // -------- Pagination --------
  const [currentPage, setCurrentPage] = useState(1);
  const [showCardLayout, setShowCardLayout] = useState(false);
  const pageSize = 10;

  // -------- API Fetch --------
  const { data, loading, error, refetch } = useGetEmployees({
    page: currentPage,
    limit: pageSize,
    search,
    sortBy,
    sortOrder,
  });

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    refetch({
      page,
      limit: pageSize,
      search,
      sortBy,
      sortOrder,
    });
  };

  // -------- Create --------
  const openCreateDialog = () => {
    setDialogMode("create");
    setDialogData(null);
    setDialogOpen(true);
  };

  // -------- View --------
  const openViewDialog = (employee: Employee) => {
    setDialogMode("view");
    setDialogData(employee);
    setDialogOpen(true);
  };

  // -------- Edit --------
  const openEditDialog = (employee: Employee) => {
    setDialogMode("edit");
    setDialogData(employee);
    setDialogOpen(true);
  };

  // -------- Delete --------
  const openDeleteDialog = (employee: Employee) => {
    setSelectedEmployee(employee);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedEmployee?.id) return;

    try {
      setIsDeleteDialogOpen(false);
      await deleteEmployee({ variables: { id: selectedEmployee.id } });

      showSuccess("Employee deleted successfully");

      refetch({
        page: currentPage,
        limit: pageSize,
        search,
        sortBy,
        sortOrder,
      });
    } catch {
      showError("Failed to delete employee");
    }
  };

  return (
    <div className="flex flex-1 flex-col">
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
          {/* <SectionCards /> */}

          <div className="w-full px-6">
            <Card className="px-4 lg:px-6 py-4 md:py-6">
              {/* HEADER */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                {/* LEFT: Filters */}
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by name..."
                    className="border rounded-lg px-3 py-2 w-48 focus:ring focus:ring-green-200 outline-none"
                  />

                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="border rounded-lg px-3 py-2 bg-white focus:ring focus:ring-green-200 cursor-pointer"
                  >
                    <option value="name">Name</option>
                    <option value="age">Age</option>
                    <option value="class">Class</option>
                  </select>

                  <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                    className="border rounded-lg px-3 py-2 bg-white focus:ring focus:ring-green-200 cursor-pointer"
                  >
                    <option value="asc">Ascending</option>
                    <option value="desc">Descending</option>
                  </select>
                </div>

                {/* RIGHT: Buttons */}
                <div className="flex gap-3 items-center">
                  {isAdmin() && (
                    <Button
                      onClick={openCreateDialog}
                      className="bg-green-600 text-white px-4 py-2 rounded-xl cursor-pointer"
                    >
                      Create Employee
                    </Button>
                  )}

                  <Button
                    onClick={() => setShowCardLayout(!showCardLayout)}
                    className="bg-black/50 text-white px-4 py-2 rounded-xl cursor-pointer flex items-center gap-2"
                  >
                    {showCardLayout ? (
                      <>
                        <Table size={18} />
                        Table View
                      </>
                    ) : (
                      <>
                        <LayoutGrid size={18} />
                        Card View
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* EMPLOYEE LIST */}
              {showCardLayout ? (
                <EmployeesCardsSection
                  employees={(data?.getEmployees || []) as Employee[]}
                  isLoading={loading}
                  isError={!!error}
                  onView={openViewDialog}
                  onEdit={openEditDialog}
                  onDelete={openDeleteDialog}
                />
              ) : (
                <EmployeeTable
                  employees={(data?.getEmployees || []) as Employee[]}
                  isLoading={loading}
                  isError={!!error}
                  onView={openViewDialog}
                  onEdit={openEditDialog}
                  onDelete={openDeleteDialog}
                />
              )}

              <PaginationComponent
                currentPage={currentPage}
                onPageChange={handlePageChange}
              />
            </Card>
          </div>
        </div>

        {/* DIALOGS */}
        <EmployeeActionDialog
          open={dialogOpen}
          setOpen={setDialogOpen}
          mode={dialogMode}
          initialData={dialogData}
        />

        <ConfirmDeleteDialog
          open={isDeleteDialogOpen}
          onOpenChange={() => setIsDeleteDialogOpen(false)}
          title="Delete Employee"
          description="Are you sure you want to delete this employee?"
          onConfirm={handleConfirmDelete}
          loading={loading}
        />
      </div>
    </div>
  );
}
