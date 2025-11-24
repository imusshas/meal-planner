"use server";

import {
  mealSchema,
  MealSchema,
} from "@/app/(dashboard)/client/_types/meal-schema";
import { toNumberSafe } from "@/lib/utils";
import { executeAction } from "@/src/lib/execute-action";
import { prisma } from "@/src/lib/prisma";

const createMeal = async (data: MealSchema) => {
  await executeAction({
    actionFn: async () => {
      const validatedData = mealSchema.parse(data);

      const meal = await prisma.meal.create({
        data: {
          userId: validatedData.userId,
          dateTime: validatedData.dateTime,
        },
      });

      await Promise.all(
        validatedData.mealFoods.map(async (food) => {
          await prisma.mealFood.create({
            data: {
              mealId: meal.id,
              foodId: food.foodId,
              amount: toNumberSafe(food.amount),
              servingUnitId: food.servingUnitId,
            },
          });
        }),
      );
    },
  });
};

const updateMeal = async (data: MealSchema) => {
  await executeAction({
    actionFn: async () => {
      const validatedData = mealSchema.parse(data);
      if (validatedData.action !== "update") {
        throw Error("Invalid meal action. Provide update instead");
      }

      await prisma.meal.update({
        where: { id: validatedData.id },
        data: {
          dateTime: validatedData.dateTime,
        },
      });

      await prisma.mealFood.deleteMany({
        where: { mealId: validatedData.id },
      });

      await Promise.all(
        validatedData.mealFoods.map(async (food) => {
          await prisma.mealFood.create({
            data: {
              mealId: validatedData.id,
              foodId: food.foodId,
              servingUnitId: food.servingUnitId,
              amount: toNumberSafe(food.amount),
            },
          });
        }),
      );
    },
  });
};

const deleteMeal = async (id: string) => {
  await executeAction({
    actionFn: async () => {
      await prisma.mealFood.deleteMany({
        where: { mealId: id },
      });

      await prisma.meal.delete({ where: { id } });
    },
  });
};

export { createMeal, deleteMeal, updateMeal };
