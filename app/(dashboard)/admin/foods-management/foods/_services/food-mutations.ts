"use server";

import {
  foodSchema,
  FoodSchemaType,
} from "@/app/(dashboard)/admin/foods-management/foods/_types/food-schema";
import { toNumberSafe } from "@/lib/utils";
import { executeAction } from "@/src/lib/execute-action";
import { prisma } from "@/src/lib/prisma";
import {
  FoodData,
  FoodServingUnitsData,
  FoodWithServingUnitsData,
} from "@/src/lib/types";

const createFood = async (
  data: FoodSchemaType,
): Promise<FoodWithServingUnitsData> => {
  return executeAction({
    actionFn: async () => {
      const validatedData = foodSchema.parse(data);
      const food: FoodData = await prisma.food.create({
        data: {
          name: validatedData.name,
          calories: toNumberSafe(validatedData.calories),
          carbohydrates: toNumberSafe(validatedData.carbohydrates),
          fat: toNumberSafe(validatedData.fat),
          fiber: toNumberSafe(validatedData.fiber),
          sugar: toNumberSafe(validatedData.sugar),
          protein: toNumberSafe(validatedData.protein),
          categoryId: validatedData.categoryId || null,
        },
      });

      const foodServingUnits: FoodServingUnitsData = await Promise.all(
        validatedData.foodServingUnits.map((unit) => {
          return prisma.foodServingUnit.create({
            data: {
              foodId: food.id,
              servingUnitId: unit.foodServingUnitId,
              grams: toNumberSafe(unit.grams),
            },
          });
        }),
      );

      return {
        ...food,
        foodServingUnits,
      };
    },
  });
};

const updateFood = async (
  data: FoodSchemaType,
): Promise<FoodWithServingUnitsData> => {
  return executeAction({
    actionFn: async () => {
      const validatedData = foodSchema.parse(data);

      if (validatedData.action !== "update") {
        throw new Error("Invalid action, expected update.");
      }

      // 1. Update the food row
      const food = await prisma.food.update({
        where: { id: validatedData.id },
        data: {
          name: validatedData.name,
          calories: toNumberSafe(validatedData.calories),
          carbohydrates: toNumberSafe(validatedData.carbohydrates),
          fat: toNumberSafe(validatedData.fat),
          fiber: toNumberSafe(validatedData.fiber),
          sugar: toNumberSafe(validatedData.sugar),
          protein: toNumberSafe(validatedData.protein),
          categoryId: validatedData.categoryId || null,
        },
      });

      await prisma.foodServingUnit.deleteMany({
        where: { foodId: validatedData.id },
      });

      const foodServingUnits: FoodServingUnitsData = await Promise.all(
        validatedData.foodServingUnits.map((unit) =>
          prisma.foodServingUnit.create({
            data: {
              foodId: validatedData.id,
              servingUnitId: unit.foodServingUnitId,
              grams: toNumberSafe(unit.grams),
            },
          }),
        ),
      );

      return {
        ...food,
        foodServingUnits,
      };
    },
  });
};

const deleteFood = async (id: string): Promise<FoodData> => {
  return executeAction({
    actionFn: async () => {
      await prisma.foodServingUnit.deleteMany({
        where: { foodId: id },
      });

      const food: FoodData = await prisma.food.delete({
        where: { id },
        include: { foodServingUnits: true },
      });

      return {
        ...food,
      };
    },
  });
};

export { createFood, updateFood, deleteFood };


