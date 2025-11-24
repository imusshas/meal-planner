import { zod } from "@/src/lib/zod";
import { regexValidator, stringValidator } from "@/src/lib/zod-validators";

const foodFiltersSchema = zod.object({
  search: stringValidator,
  caloriesRange: zod.tuple([
    regexValidator("zeroTo9999"),
    regexValidator("zeroTo9999"),
  ]),
  proteinRange: zod.tuple([
    regexValidator("zeroTo9999"),
    regexValidator("zeroTo9999"),
  ]),
  categoryId: stringValidator,
  sortBy: zod
    .enum(["name", "calories", "protein", "carbohydrate", "fat"])
    .optional(),
  sortOrder: zod.enum(["asc", "desc"]).optional(),
  page: zod.number(),
  pageSize: zod.number().max(100),
});

type FoodFiltersSchema = zod.infer<typeof foodFiltersSchema>;

const foodFiltersDefaultValues: FoodFiltersSchema = {
  search: "",
  caloriesRange: ["0", "9999"],
  proteinRange: ["0", "9999"],
  categoryId: "",
  sortBy: "name",
  sortOrder: "asc",
  page: 1,
  pageSize: 12,
};

export { foodFiltersSchema, type FoodFiltersSchema, foodFiltersDefaultValues };
