"use client";

import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import Link from "next/link";

import { useShowError, useShowSuccess } from "@/app/toastProvider";
import { SigninSchema } from "@/validations/Signin.schema";
import { isLoggedIn, saveAuthData } from "@/lib/auth";
import { AuthCard } from "../_components/AuthCard";
import { InputGroup } from "../_components/InputGroup";
import { useSignin } from "@/graphql/services/auth.service";
import { PAGES } from "@/constants";
import { useEffect } from "react";

export default function SigninForm() {
  const [signinMutation] = useSignin();
  const showSuccess = useShowSuccess();
  const showError = useShowError();
  const router = useRouter();

  useEffect(() => {
    if (isLoggedIn()) {
      router.replace(PAGES.dashboard);
    }
  }, [router]);

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: SigninSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitting(true);
      try {
        const { data } = await signinMutation({ variables: { input: values } });
        saveAuthData(data.signin.user, data.signin.token);
        showSuccess("Signin successful!");
        router.push(PAGES.dashboard);
      } catch (error: unknown) {
        if (error instanceof Error) {
          showError(error.message);
        } else {
          showError("Signin failed");
        }
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <AuthCard
      title="Welcome Back"
      subtitle="Sign in to continue accessing your dashboard."
    >
      <form onSubmit={formik.handleSubmit} className="space-y-5">
        <InputGroup
          id="email"
          label="Email"
          type="email"
          value={formik.values.email}
          placeholder="Enter your email"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.email ? formik.errors.email : ""}
        />

        <InputGroup
          id="password"
          label="Password"
          type="password"
          value={formik.values.password}
          placeholder="Enter your password"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.password ? formik.errors.password : ""}
        />

        <Button
          type="submit"
          className="w-full cursor-pointer text-lg py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-xl"
          disabled={formik.isSubmitting}
        >
          {formik.isSubmitting ? (
            <div className="flex items-center justify-center gap-2">
              <Loader2 className="animate-spin w-5 h-5" />
              Signing in...
            </div>
          ) : (
            "Sign In"
          )}
        </Button>

        <p className="text-center text-slate-200 text-sm mt-3">
          Don’t have an account?{" "}
          <Link
            href={PAGES.signup}
            className="text-blue-400 font-medium hover:underline"
          >
            Create one
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}
