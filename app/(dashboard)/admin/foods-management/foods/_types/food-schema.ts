import { zod } from "@/src/lib/zod";
import {
  requiredTrimmedStringValidator,
  regexValidator,
  requiredSelectValidator,
} from "@/src/lib/zod-validators";

const foodSchema = zod.intersection(
  zod.object({
    name: requiredTrimmedStringValidator,
    calories: regexValidator("zeroTo9999"),
    protein: regexValidator("zeroTo9999"),
    fat: regexValidator("zeroTo9999"),
    carbohydrates: regexValidator("zeroTo9999"),
    fiber: regexValidator("zeroTo9999"),
    sugar: regexValidator("zeroTo9999"),
    categoryId: requiredSelectValidator,
    foodServingUnits: zod.array(
      zod.object({
        foodServingUnitId: requiredSelectValidator,
        grams: regexValidator("zeroTo9999"),
      }),
    ),
  }),
  zod.discriminatedUnion("action", [
    zod.object({ action: zod.literal("create") }),
    zod.object({ action: zod.literal("update"), id: zod.string().min(1) }),
  ]),
);

type FoodSchemaType = zod.infer<typeof foodSchema>;
type UpdateFoodSchemaType = Omit<
  Extract<FoodSchemaType, { action: "update" }>,
  "action"
>;

const foodDefaultValues: FoodSchemaType = {
  action: "create",
  foodServingUnits: [],
  name: "",
  categoryId: "",
  calories: "",
  carbohydrates: "",
  fat: "",
  fiber: "",
  protein: "",
  sugar: "",
};

export {
  foodSchema,
  type FoodSchemaType,
  type UpdateFoodSchemaType,
  foodDefaultValues,
};
