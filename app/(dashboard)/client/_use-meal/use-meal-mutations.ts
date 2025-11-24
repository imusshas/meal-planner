import {
  createMeal,
  deleteMeal,
  updateMeal,
} from "@/app/(dashboard)/client/_services/meal-mutations";
import { MealSchema } from "@/app/(dashboard)/client/_types/meal-schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

type MealMutationOptions = {
  onSuccess?: () => void;
};

const useCreateMeal = ({ onSuccess }: MealMutationOptions = {}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: MealSchema) => createMeal(data),
    onSuccess: () => {
      onSuccess?.();
      toast.success("Meal created successfully.");
      queryClient.invalidateQueries({ queryKey: ["meals"] });
    },
    onError: () => {
      toast.error("Unable to create meal. Please try again.");
    },
  });
};

const useUpdateMeal = ({ onSuccess }: MealMutationOptions = {}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: MealSchema) => updateMeal(data),
    onSuccess: () => {
      onSuccess?.();
      toast.success("Meal updated successfully.");
      queryClient.invalidateQueries({ queryKey: ["meals"] });
    },
    onError: () => {
      toast.error("Unable to update meal. Please try again.");
    },
  });
};

const useDeleteMeal = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteMeal(id),
    onSuccess: () => {
      toast.success("Meal deleted successfully.");
      queryClient.invalidateQueries({ queryKey: ["meals"] });
    },
    onError: () => {
      toast.error("Unable to delete meal. Please try again.");
    },
  });
};

export { useCreateMeal, useDeleteMeal, useUpdateMeal };
