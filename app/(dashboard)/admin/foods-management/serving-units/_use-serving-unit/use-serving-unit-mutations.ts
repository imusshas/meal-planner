import {
  createServingUnit,
  deleteServingUnit,
  updateServingUnit,
} from "@/app/(dashboard)/admin/foods-management/serving-units/_services/serving-unit-mutations";

import { ServingUnitSchemaType } from "@/app/(dashboard)/admin/foods-management/serving-units/_types/serving-unit-schema";
import { ServingUnitsData } from "@/src/lib/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
type ServingUnitMutationOptions = {
  onSuccess?: () => void;
};

const useCreateServingUnit = ({ onSuccess }: ServingUnitMutationOptions = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: ServingUnitSchemaType) => createServingUnit(data),
    onSuccess: async (createdServingUnit) => {
      await queryClient.cancelQueries({ queryKey: ["serving-units"] });
      queryClient.setQueryData<ServingUnitsData>(
        ["serving-units"],
        (oldData) => {
          if (!oldData) return [createdServingUnit];
          return [createdServingUnit, ...oldData];
        },
      );
      onSuccess?.();
      toast.success("Serving unit created successfully.");
    },
    onError: () => {
      toast.error("Error creating serving unit. Please try again.");
    },
  });
};

const useUpdateServingUnit = ({ onSuccess }: ServingUnitMutationOptions = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: ServingUnitSchemaType) => updateServingUnit(data),
    onSuccess: async (updatedServingUnit) => {
      await queryClient.cancelQueries({ queryKey: ["serving-units"] });
      queryClient.setQueryData<ServingUnitsData>(
        ["serving-units"],
        (oldData) => {
          if (!oldData) return [updatedServingUnit];
          return oldData.map((ServingUnit) =>
            ServingUnit.id === updatedServingUnit.id
              ? updatedServingUnit
              : ServingUnit,
          );
        },
      );
      onSuccess?.();
      toast.success("Serving unit updated successfully.");
    },
    onError: () => {
      toast.error("Error updating serving unit. Please try again.");
    },
  });
};

const useDeleteServingUnit = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => await deleteServingUnit(id),
    onSuccess: async (deletedServingUnit) => {
      await queryClient.cancelQueries({ queryKey: ["serving-units"] });
      queryClient.setQueryData<ServingUnitsData>(
        ["serving-units"],
        (oldData) => {
          if (!oldData) return;
          return oldData.filter(
            (ServingUnit) => ServingUnit.id !== deletedServingUnit.id,
          );
        },
      );
      toast.success("Serving unit deleted successfully.");
    },
    onError: () => {
      toast.error("Error deleting serving unit. Please try again.");
    },
  });
};

export { useCreateServingUnit, useUpdateServingUnit, useDeleteServingUnit };
