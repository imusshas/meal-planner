import { zod } from "@/src/lib/zod";
import { emailValidator, passwordValidator } from "@/src/lib/zod-validators";

const signInSchema = zod.object({
  email: emailValidator,
  password: passwordValidator,
  rememberMe: zod.boolean(),
});

type SignInSchemaType = zod.infer<typeof signInSchema>;

const signInDefaultValues: SignInSchemaType = {
  email: "",
  password: "",
  rememberMe: false,
};

export { signInSchema, type SignInSchemaType, signInDefaultValues };
