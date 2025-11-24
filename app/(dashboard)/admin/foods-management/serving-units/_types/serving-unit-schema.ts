import { zod } from "@/src/lib/zod";
import { requiredTrimmedStringValidator } from "@/src/lib/zod-validators";

const servingUnitSchema = zod.intersection(
  zod.object({
    name: requiredTrimmedStringValidator,
  }),
  zod.discriminatedUnion("action", [
    zod.object({ action: zod.literal("create") }),
    zod.object({ action: zod.literal("update"), id: zod.string().min(1) }),
  ]),
);

type ServingUnitSchemaType = zod.infer<typeof servingUnitSchema>;
type UpdateServingUnitSchemaType = Omit<
  Extract<ServingUnitSchemaType, { action: "update" }>,
  "action"
>;

const servingUnitDefaultValues: ServingUnitSchemaType = {
  action: "create",
  name: "",
};

export {
  servingUnitSchema,
  type ServingUnitSchemaType,
  type UpdateServingUnitSchemaType,
  servingUnitDefaultValues,
};
