import { z as zod } from "zod";

zod.config({
  customError: (issue) => {
    switch (issue.code) {
      case "invalid_type":
        if (issue.input === "undefined" || issue.input === "null")
          return "This field is required";
        if (issue.expected === "string") return "Please enter text";
        if (issue.expected === "number") return "Please enter a number";
        return "Invalid value type";

      case "too_small":
        if (issue.origin === "string")
          return `Minimum ${issue.minimum} characters required`;
        if (issue.origin === "number")
          return `Number must be ≥ ${issue.minimum}`;
        return "Value is too small";

      case "too_big":
        if (issue.origin === "string")
          return `Maximum ${issue.maximum} characters allowed`;
        if (issue.origin === "number")
          return `Number must be ≤ ${issue.maximum}`;
        return "Value is too large";

      case "invalid_format":
        if (issue.format === "email")
          return "Please enter a valid email address";
        if (issue.format === "url") return "Please enter a valid URL";
        if (issue.format === "date") return "Please enter a valid date";
        return "Invalid text format";

      case "invalid_value":
        return issue.message ?? "Invalid value";

      case "custom":
        return issue.message ?? "Invalid value";

      default:
        return issue.message;
    }
  },
});

export { zod };
