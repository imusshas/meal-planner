import {
  createFood,
  deleteFood,
  updateFood,
} from "@/app/(dashboard)/admin/foods-management/foods/_services/food-mutations";
import { FoodSchemaType } from "@/app/(dashboard)/admin/foods-management/foods/_types/food-schema";
import { FoodsWithServingUnitsData } from "@/src/lib/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

type FoodMutationOptions = {
  onSuccess?: () => void;
};

const useCreateFood = ({ onSuccess }: FoodMutationOptions = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: FoodSchemaType) => createFood(data),
    onSuccess: async (createdFood) => {
      await queryClient.cancelQueries({ queryKey: ["foods"] });
      // queryClient.setQueryData<FoodsWithServingUnitsData>(
      //   ["foods"],
      //   (oldData) => {
      //     if (!oldData) return [createdFood];
      //     return [createdFood, ...oldData];
      //   },
      // );
      await queryClient.invalidateQueries({ queryKey: ["foods"] });
      onSuccess?.();
      toast.success("Food created successfully.");
    },
    onError: () => {
      toast.error("Error creating food. Please try again.");
    },
  });
};

const useUpdateFood = ({ onSuccess }: FoodMutationOptions = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: FoodSchemaType) => updateFood(data),
    onSuccess: async (updatedFood) => {
      // await queryClient.cancelQueries({ queryKey: ["foods"] });
      // queryClient.setQueryData<FoodsWithServingUnitsData>(
      //   ["foods"],
      //   (oldData) => {
      //     if (!oldData) return [updatedFood];
      //     return oldData.map((food) =>
      //       food.id === updatedFood.id ? updatedFood : food,
      //     );
      //   },
      // );
      await queryClient.invalidateQueries({ queryKey: ["foods"] });
      onSuccess?.();
      toast.success("Food updated successfully.");
    },
    onError: () => {
      toast.error("Error updating food. Please try again.");
    },
  });
};

const useDeleteFood = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => await deleteFood(id),
    onSuccess: async (deletedFood) => {
      // await queryClient.cancelQueries({ queryKey: ["foods"] });
      // queryClient.setQueryData<FoodsWithServingUnitsData>(
      //   ["foods"],
      //   (oldData) => {
      //     if (!oldData) return;
      //     return oldData.filter((food) => food.id !== deletedFood.id);
      //   },
      // );
      await queryClient.invalidateQueries({ queryKey: ["foods"] });
      toast.success("Food deleted successfully.");
    },
    onError: () => {
      toast.error("Error deleting food. Please try again");
    },
  });
};

export { useCreateFood, useUpdateFood, useDeleteFood };
