import { zod } from "@/src/lib/zod";

const patterns = {
  zeroTo9999: /^(|0|0\.\d{0,2}|[1-9]\d{0,3}(\.\d{0,2})?)$/,
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  minimumOneUpperCaseLetter: /[A-Z]/,
  minimumOneLowerCaseLetter: /[a-z]/,
  minimumOneDigit: /[0-9]/,
  minimumOneSpecialCharacter: /[@$!%*#?&]/,
  minEightCharacters: /^.{8,}$/,
};

type PatternKey = keyof typeof patterns;

const regexValidator = (patternKey: PatternKey) => {
  const selectedPattern = patterns[patternKey];
  let errorMessage: string = "Invalid input format.";

  switch (patternKey) {
    case "zeroTo9999":
      errorMessage =
        "Please enter a number between 0 and 9999 with up to 2 decimal places.";
      break;
    case "email":
      errorMessage = "Please enter a valid email address.";
      break;
    case "minimumOneUpperCaseLetter":
      errorMessage = "Must include at least one uppercase letter.";
      break;
    case "minimumOneLowerCaseLetter":
      errorMessage = "Must include at least one lowercase letter.";
      break;
    case "minimumOneDigit":
      errorMessage = "Must include at least one digit (0-9).";
      break;
    case "minimumOneSpecialCharacter":
      errorMessage = "Must include at least one special character (@$!%*#?&).";
      break;
    case "minEightCharacters":
      errorMessage = "Must be at least 8 characters long.";
      break;
    default:
      errorMessage = errorMessage;
  }
  return zod.string().regex(selectedPattern, { error: errorMessage });
};
const stringValidator = zod.string();
const requiredTrimmedStringValidator = zod.string().min(1).max(255).trim();
const requiredSelectValidator = zod.string().min(1, "Please select one");
const emailValidator = zod.email();
const passwordValidator = zod
  .string()
  .min(8)
  .max(255)
  .refine((str) => patterns.minimumOneUpperCaseLetter.test(str), {
    error: "Minimum one upper case letter",
  })
  .refine((str) => patterns.minimumOneLowerCaseLetter.test(str), {
    error: "Minimum one lower case letter",
  })
  .refine((str) => patterns.minimumOneDigit.test(str), {
    error: "Minimum one digit",
  })
  .refine((str) => patterns.minimumOneSpecialCharacter.test(str), {
    error: "Minimum one special character(@$!%*#?&)",
  });

export {
  stringValidator,
  requiredTrimmedStringValidator,
  requiredSelectValidator,
  emailValidator,
  passwordValidator,
  regexValidator,
};
