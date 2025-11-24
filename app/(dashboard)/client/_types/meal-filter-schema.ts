import { zod } from "@/src/lib/zod";
import { requiredTrimmedStringValidator } from "@/src/lib/zod-validators";

const mealFiltersSchema = zod.object({
  userId: requiredTrimmedStringValidator,
  dateTime: zod.coerce.date(),
});

type MealFiltersSchema = zod.infer<typeof mealFiltersSchema>;

const mealFiltersDefaultValues: MealFiltersSchema = {
  userId: "",
  dateTime: new Date(),
};

export { mealFiltersDefaultValues, mealFiltersSchema, type MealFiltersSchema };
