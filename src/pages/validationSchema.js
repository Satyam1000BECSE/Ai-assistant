//pages/validationSchema.js
import * as Yup from "yup";

export const loginSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email")
    .required("Email is required"),

  password: Yup.string()
    .min(6, "Minimum 6 characters")
    .required("Password is required")
});

export const registerSchema = Yup.object({
  name: Yup.string().required("Name required"),

  email: Yup.string()
    .email("Invalid email")
    .required("Email required"),

  password: Yup.string()
    .min(6, "Minimum 6 characters")
    .required("Password required")
});
