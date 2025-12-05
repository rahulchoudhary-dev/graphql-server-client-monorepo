import * as Yup from "yup";
export const SignupSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Minimum 6 characters")
    .required("Password is required"),
  role: Yup.string().oneOf(["ADMIN", "USER"], "Invalid role").required(),
});
