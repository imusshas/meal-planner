import { zod } from "@/src/lib/zod";
import {
  regexValidator,
  requiredTrimmedStringValidator,
} from "@/src/lib/zod-validators";

const mealSchema = zod.intersection(
  zod.object({
    userId: requiredTrimmedStringValidator,
    dateTime: zod.date(),
    mealFoods: zod.array(
      zod.object({
        foodId: requiredTrimmedStringValidator,
        servingUnitId: requiredTrimmedStringValidator,
        amount: regexValidator("zeroTo9999"),
      }),
    ),
  }),
  zod.discriminatedUnion("action", [
    zod.object({ action: zod.literal("create") }),
    zod.object({
      action: zod.literal("update"),
      id: requiredTrimmedStringValidator,
    }),
  ]),
);

type MealSchema = zod.infer<typeof mealSchema>;
type UpdateMealSchema = Omit<
  Extract<MealSchema, { action: "update" }>,
  "action"
>;

const mealDefaultValues: MealSchema = {
  action: "create",
  dateTime: new Date(),
  mealFoods: [],
  userId: "",
};

export {
  mealDefaultValues,
  mealSchema,
  type MealSchema,
  type UpdateMealSchema,
};
