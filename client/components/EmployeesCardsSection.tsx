import { Card, CardAction, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { isAdmin } from "@/lib/utils";
import { DeleteButton, EditButton } from "./ActionButtons";
import { Employee } from "@/types/employee";

interface EmployeeCardProps {
  employees: Employee[];
  isLoading: boolean;
  isError: boolean;
  onEdit?: (employee: Employee) => void;
  onView: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
}

export default function EmployeesCardsSection({
  employees,
  isLoading = false,
  isError = false,
  onEdit,
  onView,
  onDelete,
}: EmployeeCardProps) {
  const isAdminUser = isAdmin();

  if (isLoading) return <div>Loading employees...</div>;
  if (isError) return <div>Error loading employees.</div>;
  if (!employees || employees.length === 0) return <div>No employees found.</div>;

  return (
    <div className="grid gap-4 p-4 grid-cols-[repeat(auto-fill,minmax(250px,1fr))]">
      {employees.map((employee) => (
        <Card
          key={employee.id}
          className="@container/card flex-1 cursor-pointer transition-transform duration-200 ease-in-out hover:scale-105 hover:shadow-lg"
          style={{ minWidth: "250px", maxWidth: "350px", width: "100%" }}
          onClick={() => onView(employee) }
        >
          <CardHeader>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              {employee.name}
            </CardTitle>
            <CardAction className="flex gap-2">
              {isAdminUser && (
                <>
                  <EditButton
                    onClick={(e) => {
                      e?.stopPropagation();
                      onEdit?.(employee);
                    }}
                  />
                  <DeleteButton
                    onDelete={(e) => {
                      e?.stopPropagation();
                      onDelete(employee);
                    }}
                  />
                </>
              )}
            </CardAction>
          </CardHeader>

          <CardFooter className="flex-col items-start gap-1.5 text-sm">
            <div className="line-clamp-1 flex gap-2 font-medium">
              Age: {employee.age} | Class: {employee.class}
            </div>
            <div className="text-muted-foreground">
              Expertise: {employee.subjects.join(", ")}
            </div>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
