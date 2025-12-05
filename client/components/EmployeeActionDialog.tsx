"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CustomSelect } from "@/components/CustomSelect";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Loader2 } from "lucide-react";
import { useShowError, useShowSuccess } from "@/app/toastProvider";
import { InputGroup } from "@/app/(auth)/_components/InputGroup";
import {
  useAddEmployee,
  useUpdateEmployee,
} from "@/graphql/services/employees.service";
import { useState, useEffect } from "react";
import { Employee } from "@/types/employee";
import { isAdmin } from "@/lib/utils";

const CLASS_OPTIONS = [
  { label: "Class A", value: "A" },
  { label: "Class B", value: "B" },
  { label: "Class C", value: "C" },
  { label: "Class D", value: "D" },
];

const SUBJECT_OPTIONS = [
  { label: "Math", value: "Math" },
  { label: "Science", value: "Science" },
  { label: "English", value: "English" },
  { label: "History", value: "History" },
  { label: "Physics", value: "Physics" },
];

interface EmployeeFormValues {
  name: string;
  class: string;
  age: string;
  subjects: string[];
}

export default function EmployeeActionDialog({
  open,
  setOpen,
  mode = "create",
  initialData = null,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
  mode?: "create" | "view" | "edit";
  initialData?: Employee | null;
}) {
  const showSuccess = useShowSuccess();
  const showError = useShowError();

  const [addEmployee] = useAddEmployee();
  const [updateEmployee] = useUpdateEmployee();
  const [currentMode, setCurrentMode] = useState(mode);
  const isAdminUser = isAdmin();

  useEffect(() => {
    setCurrentMode(mode);
  }, [mode, open]);

  useEffect(() => {
    setCurrentMode(mode);

    if (open && mode === "create") {
      formik.resetForm({
        values: {
          name: "",
          class: "",
          age: "",
          subjects: [],
        },
      });
    }
  }, [mode, open]);

  const isView = currentMode === "view";
  const isEdit = currentMode === "edit";
  const isCreate = currentMode === "create";

  // ------------------ ADD YUP VALIDATION ------------------
  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    age: Yup.number()
      .typeError("Age must be a number")
      .required("Age is required")
      .min(1, "Age must be at least 1")
      .max(100, "Age cannot exceed 100"),
    class: Yup.string().required("Class is required"),
    subjects: Yup.array()
      .of(Yup.string().required("Select at least one subject"))
      .min(1, "Select at least one subject"),
  });

  const formik = useFormik<EmployeeFormValues>({
    initialValues: {
      name: "",
      class: "",
      age: "",
      subjects: [],
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        setSubmitting(true);

        const formattedValues = {
          name: values.name,
          class: values.class,
          age: Number(values.age),
          subjects: Array.isArray(values.subjects)
            ? values.subjects
            : [values.subjects],
        };

        if (isCreate) {
          await addEmployee({
            variables: { input: formattedValues },
          });
          showSuccess("Employee created successfully");
        }

        if (isEdit) {
          if (!initialData?.id) throw new Error("Missing employee ID");

          await updateEmployee({
            variables: {
              id: initialData.id,
              input: formattedValues,
            },
          });

          showSuccess("Employee updated successfully");
        }

        setOpen(false);
      } catch (error: unknown) {
        if (error instanceof Error) {
          showError(error.message);
        } else {
          showError("Failed to submit employee");
        }
      } finally {
        setSubmitting(false);
      }
    },
  });

  useEffect(() => {
    if (initialData && (isView || isEdit)) {
      formik.setValues({
        name: initialData.name || "",
        class: initialData.class || "",
        age: initialData.age?.toString() || "",
        subjects: initialData.subjects || [],
      });
    }
  }, [initialData, isView, isEdit]);

  const fieldsDisabled = isView;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="bg-slate-900 text-white border border-slate-700">
        <DialogHeader>
          <DialogTitle className="text-xl">
            {isCreate && "Create Employee"}
            {isView && "View Employee"}
            {isEdit && "Edit Employee"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={formik.handleSubmit} className="space-y-5 mt-3">
          <InputGroup
            id="name"
            label="Name"
            type="text"
            value={formik.values.name}
            onChange={formik.handleChange}
            placeholder="Enter name"
            disabled={fieldsDisabled}
            error={formik.touched.name && formik.errors.name}
          />

          <InputGroup
            id="age"
            label="Age"
            type="number"
            value={formik.values.age}
            onChange={formik.handleChange}
            placeholder="Enter age"
            disabled={fieldsDisabled}
            error={formik.touched.age && formik.errors.age}
          />

          {fieldsDisabled ? (
            <InputGroup
              id="class"
              label="Class"
              type="text"
              value={formik.values.class}
              disabled
            />
          ) : (
            <CustomSelect
              label="Class"
              value={formik.values.class}
              options={CLASS_OPTIONS}
              onChange={(v) => formik.setFieldValue("class", v)}
            />
          )}
          {formik.touched.class && formik.errors.class && (
            <p className="text-red-500 text-sm">{formik.errors.class}</p>
          )}

          {fieldsDisabled ? (
            <InputGroup
              id="subjects"
              label="Expertise"
              type="text"
              value={formik.values.subjects?.[0] || ""}
              disabled
            />
          ) : (
            <CustomSelect
              label="Expertise"
              value={formik.values.subjects[0]}
              options={SUBJECT_OPTIONS}
              onChange={(v) => formik.setFieldValue("subjects", [v])}
            />
          )}
          {formik.touched.subjects && formik.errors.subjects && (
            <p className="text-red-500 text-sm">
              {Array.isArray(formik.errors.subjects)
                ? formik.errors.subjects[0]
                : formik.errors.subjects}
            </p>
          )}

          {(isCreate || isEdit) && (
            <Button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 rounded-xl cursor-pointer"
              disabled={formik.isSubmitting}
            >
              {formik.isSubmitting ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="animate-spin" />
                  Saving...
                </div>
              ) : isCreate ? (
                "Create Employee"
              ) : (
                "Save Changes"
              )}
            </Button>
          )}
        </form>

        {isView && isAdminUser && (
          <Button
            className="w-full bg-blue-600 hover:bg-blue-700 mt-3"
            onClick={() => setCurrentMode("edit")}
          >
            Edit
          </Button>
        )}
      </DialogContent>
    </Dialog>
  );
}
