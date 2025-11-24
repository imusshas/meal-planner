"use server";

import {
  mealFiltersSchema,
  MealFiltersSchema,
} from "@/app/(dashboard)/client/_types/meal-filter-schema";
import { Prisma } from "@/src/generated/prisma/client";
import { prisma } from "@/src/lib/prisma";
import { MealWithMealFoodsData } from "@/src/lib/types";

const getMeals = async (filters: MealFiltersSchema) => {
  const validatedFilters = mealFiltersSchema.parse(filters);

  const { dateTime, userId } = validatedFilters || {};

  const where: Prisma.MealWhereInput = {};

  if (dateTime !== undefined) {
    const startDate = new Date(dateTime);
    startDate.setHours(0, 0, 0, 0);

    const endDate = new Date(dateTime);
    endDate.setHours(23, 59, 59, 999);
    where.dateTime = {
      gte: startDate,
      lte: endDate,
    };
  }

  where.userId = {
    equals: userId,
  };

  const data = await prisma.meal.findMany({
    where,
    orderBy: { dateTime: "desc" },
    include: {
      mealFoods: {
        include: {
          food: true,
          servingUnit: true,
        },
      },
    },
  });

  return data;
};

const getMeal = async (id: string): Promise<MealWithMealFoodsData | null> => {
  return prisma.meal.findFirst({
    where: { id },
    include: {
      mealFoods: true,
    },
  });
};

export { getMeal, getMeals };
