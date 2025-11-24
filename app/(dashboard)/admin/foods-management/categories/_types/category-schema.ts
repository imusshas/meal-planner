import { zod } from "@/src/lib/zod";
import { requiredTrimmedStringValidator } from "@/src/lib/zod-validators";

const categorySchema = zod.intersection(
  zod.object({
    name: requiredTrimmedStringValidator,
  }),
  zod.discriminatedUnion("action", [
    zod.object({ action: zod.literal("create") }),
    zod.object({ action: zod.literal("update"), id: zod.string().min(1) }),
  ]),
);

type CategorySchemaType = zod.infer<typeof categorySchema>;
type UpdateCategorySchemaType = Omit<
  Extract<CategorySchemaType, { action: "update" }>,
  "action"
>;

const categoryDefaultValues: CategorySchemaType = {
  action: "create",
  name: "",
};

export {
  categorySchema,
  type CategorySchemaType,
  type UpdateCategorySchemaType,
  categoryDefaultValues,
};
