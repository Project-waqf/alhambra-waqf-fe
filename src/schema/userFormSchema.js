import * as yup from "yup";

export const userSchemaForm = yup.object().shape({
  email: yup.string().required("Email is required"),
  name: yup
    .string()
    .required("Fullname is required")
    .min(5, "Fullname is too short")
    .max(50, "Fullname is too long"),
});
