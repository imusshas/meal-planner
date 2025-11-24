"use server";

import {
  foodFiltersSchema,
  FoodFiltersSchema,
} from "@/app/(dashboard)/admin/foods-management/foods/_types/food-filters-schema";
import { FoodWithServingUnitsData, PaginatedResult } from "@/src/lib/types";
import { FoodWhereInput } from "@/src/generated/prisma/models";
import { prisma } from "@/src/lib/prisma";

const getFoods = async (
  filters: FoodFiltersSchema,
): Promise<PaginatedResult<FoodWithServingUnitsData>> => {
  const {
    where,
    page,
    pageSize,
    sortBy = "name",
    sortOrder,
  } = getFilters(filters);
  const skip = (page - 1) * pageSize;

  const [data, total] = await Promise.all([
    prisma.food.findMany({
      where,
      orderBy: { [sortBy]: sortOrder },
      skip,
      take: pageSize,
      include: { foodServingUnits: true },
    }),
    prisma.food.count({ where }),
  ]);

  return {
    data,
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  };
};

const getFood = async (id: string): Promise<FoodWithServingUnitsData | null> =>
  prisma.food.findUnique({
    where: { id },
    include: { foodServingUnits: true },
  });

export { getFoods, getFood };

// Private methods

function getFilters(filters: FoodFiltersSchema): {
  where: FoodWhereInput;
  page: FoodFiltersSchema["pageSize"];
  pageSize: FoodFiltersSchema["pageSize"];
  sortBy: FoodFiltersSchema["sortBy"];
  sortOrder: FoodFiltersSchema["sortOrder"];
} {
  const validatedFilters = foodFiltersSchema.parse(filters);
  const {
    search,
    caloriesRange,
    proteinRange,
    categoryId,
    page,
    pageSize,
    sortBy,
    sortOrder,
  } = validatedFilters;

  const where: FoodWhereInput = {};

  if (search) {
    where.name = {
      contains: search,
      mode: "insensitive",
    };
  }

  const [minCaloriesStr, maxCaloriesStr] = caloriesRange;
  const numericMinCalories = strToNumeric(minCaloriesStr);
  const numericMaxCalories = strToNumeric(maxCaloriesStr);

  if (isValidNumber(numericMinCalories) || isValidNumber(numericMaxCalories)) {
    where.calories = {};
    if (isValidNumber(numericMinCalories)) {
      where.calories.gte = numericMinCalories;
    }

    if (isValidNumber(numericMaxCalories)) {
      where.calories.lte = numericMaxCalories;
    }
  }

  const [minProteinStr, maxProteinStr] = proteinRange;
  const numericMinProtein = strToNumeric(minProteinStr);
  const numericMaxProtein = strToNumeric(maxProteinStr);

  if (isValidNumber(numericMinProtein) || isValidNumber(numericMaxProtein)) {
    where.protein = {};
    if (isValidNumber(numericMinProtein)) {
      where.protein.gte = numericMinProtein;
    }

    if (isValidNumber(numericMaxProtein)) {
      where.protein.lte = numericMaxProtein;
    }
  }

  if (categoryId) {
    where.category = {
      id: categoryId,
    };
  }

  return { where, page, pageSize, sortBy, sortOrder };
}

function strToNumeric(str: string): number | undefined {
  if (str === "") {
    return undefined;
  }
  const numeric = Number(str);
  return Number.isNaN(numeric) ? undefined : numeric;
}

function isValidNumber(num: number | undefined): boolean {
  return num || num === 0 ? true : false;
}
