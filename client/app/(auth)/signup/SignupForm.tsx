"use client";

import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { CustomSelect } from "@/components/CustomSelect";
import { SignupSchema } from "@/validations/Signup.schema";
import { useShowError, useShowSuccess } from "@/app/toastProvider";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { AuthCard } from "../_components/AuthCard";
import { InputGroup } from "../_components/InputGroup";
import { PAGES, ROLE_OPTIONS } from "@/constants";
import { useSignup } from "@/graphql/services/auth.service";

export default function SignupForm() {
  const [signupMutation] = useSignup();
  const showSuccess = useShowSuccess();
  const showError = useShowError();
  const router = useRouter();

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      role: "USER",
    },
    validationSchema: SignupSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitting(true);
      try {
        await signupMutation({ variables: { input: values } });
        showSuccess("Signup successful!");
        router.push(PAGES.signin);
      } catch (error: unknown) {
        if (error instanceof Error) {
          showError(error.message);
        } else {
          showError("Signup failed");
        }
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <AuthCard
      title="Create Your Account"
      subtitle="Join us to access exclusive features and dashboard insights."
    >
      <form onSubmit={formik.handleSubmit} className="space-y-5">
        {/* Name */}
        <InputGroup
          id="name"
          label="Name"
          type="text"
          placeholder="Enter your name"
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.name ? formik.errors.name : ""}
        />

        {/* Email */}
        <InputGroup
          id="email"
          label="Email"
          type="email"
          placeholder="Enter your email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.email ? formik.errors.email : ""}
        />

        {/* Password */}
        <InputGroup
          id="password"
          label="Password"
          type="password"
          placeholder="Enter your password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.password ? formik.errors.password : ""}
        />

        {/* Role */}
        <CustomSelect
          label="Role"
          value={formik.values.role}
          onChange={(v) => formik.setFieldValue("role", v)}
          options={ROLE_OPTIONS}
        />

        {/* Button */}
        <Button
          type="submit"
          className="w-full text-lg py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-xl"
          disabled={formik.isSubmitting}
        >
          {formik.isSubmitting ? (
            <div className="flex items-center justify-center gap-2">
              <Loader2 className="animate-spin w-5 h-5" />
              Creating account...
            </div>
          ) : (
            "Create Account"
          )}
        </Button>

        {/* Sign in redirect */}
        <p className="text-center text-slate-200 text-sm mt-3">
          Already have an account?{" "}
          <Link
            href={PAGES.signin}
            className="text-blue-400 font-medium hover:underline"
          >
            Sign In
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}
