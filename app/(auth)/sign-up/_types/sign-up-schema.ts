import { zod } from "@/src/lib/zod";
import {
  emailValidator,
  passwordValidator,
  requiredTrimmedStringValidator,
} from "@/src/lib/zod-validators";

const signUpSchema = zod
  .object({
    name: requiredTrimmedStringValidator,
    email: emailValidator,
    password: passwordValidator,
    confirmPassword: zod.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "Passwords don't match",
    path: ["confirmPassword"],
  });

type SignUpSchemaType = zod.infer<typeof signUpSchema>;

const signupDefaultValues: SignUpSchemaType = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export { signUpSchema, type SignUpSchemaType, signupDefaultValues };
