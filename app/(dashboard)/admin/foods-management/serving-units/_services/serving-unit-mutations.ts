"use server";

import { ServingUnitSchemaType } from "@/app/(dashboard)/admin/foods-management/serving-units/_types/serving-unit-schema";
import { ServingUnitData } from "@/src/lib/types";
import { executeAction } from "@/src/lib/execute-action";
import { prisma } from "@/src/lib/prisma";

const createServingUnit = async (
  data: ServingUnitSchemaType,
): Promise<ServingUnitData> => {
  return executeAction({
    actionFn: () => prisma.servingUnit.create({ data: { name: data.name } }),
  });
};

const updateServingUnit = async (
  data: ServingUnitSchemaType,
): Promise<ServingUnitData> => {
  if (data.action !== "update") {
    throw new Error("Invalid action, expected update.");
  }
  return executeAction({
    actionFn: () =>
      prisma.servingUnit.update({
        where: { id: data.id },
        data: { name: data.name },
      }),
  });
};

const deleteServingUnit = async (id: string): Promise<ServingUnitData> => {
  return executeAction({
    actionFn: () => prisma.servingUnit.delete({ where: { id } }),
  });
};

export { createServingUnit, updateServingUnit, deleteServingUnit };
