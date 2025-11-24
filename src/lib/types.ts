import { Prisma } from "@/src/generated/prisma/client";

export type CategoryData = Prisma.CategoryGetPayload<true>;
export type CategoriesData = CategoryData[];

export type ServingUnitData = Prisma.ServingUnitGetPayload<true>;
export type ServingUnitsData = ServingUnitData[];

export type FoodData = Prisma.FoodGetPayload<true>;
export type FoodsData = FoodData[];

export type FoodServingUnitData = Prisma.FoodServingUnitGetPayload<true>;
export type FoodServingUnitsData = FoodServingUnitData[];

export type FoodWithServingUnitsData = Prisma.FoodGetPayload<{
  include: { foodServingUnits: true };
}>;
export type FoodsWithServingUnitsData = FoodWithServingUnitsData[];

export type FoodWhereInput = Prisma.FoodWhereInput;

export type MealData = Prisma.MealGetPayload<true>;
export type MealWithMealFoodsData = Prisma.MealGetPayload<{
  include: { mealFoods: true };
}>;

export type PaginatedResult<T> = {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};
