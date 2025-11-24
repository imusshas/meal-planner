"use server";

import { CategorySchemaType } from "@/app/(dashboard)/admin/foods-management/categories/_types/category-schema";
import { CategoryData } from "@/src/lib/types";
import { executeAction } from "@/src/lib/execute-action";
import { prisma } from "@/src/lib/prisma";

const createCategory = async (
  data: CategorySchemaType,
): Promise<CategoryData> => {
  return executeAction({
    actionFn: () => prisma.category.create({ data: { name: data.name } }),
  });
};

const updateCategory = async (
  data: CategorySchemaType,
): Promise<CategoryData> => {
  if (data.action !== "update") {
    throw new Error("Invalid action, expected update.");
  }
  return executeAction({
    actionFn: () =>
      prisma.category.update({
        where: { id: data.id },
        data: { name: data.name },
      }),
  });
};

const deleteCategory = async (id: string): Promise<CategoryData> => {
  return executeAction({
    actionFn: () => prisma.category.delete({ where: { id } }),
  });
};

export { createCategory, updateCategory, deleteCategory };
