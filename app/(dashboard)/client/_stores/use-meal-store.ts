import {
  mealFiltersDefaultValues,
  MealFiltersSchema,
} from "@/app/(dashboard)/client/_types/meal-filter-schema";
import { UpdateMealSchema } from "@/app/(dashboard)/client/_types/meal-schema";
import { createStore } from "@/stores/create-store";

type State = {
  selectedMeal: UpdateMealSchema | null;
  mealDialogOpen: boolean;
  mealFilters: MealFiltersSchema;
};

type Actions = {
  updateSelectedMeal: (id: State["selectedMeal"]) => void;
  updateMealDialogOpen: (is: State["mealDialogOpen"]) => void;
  updateMealFilters: (filters: State["mealFilters"]) => void;
};

type Store = State & Actions;

const useMealsStore = createStore<Store>(
  (set) => ({
    selectedMeal: null,
    updateSelectedMeal: (meal) =>
      set((state) => {
        state.selectedMeal = meal;
      }),
    mealDialogOpen: false,
    updateMealDialogOpen: (is) =>
      set((state) => {
        state.mealDialogOpen = is;
      }),
    mealFilters: mealFiltersDefaultValues,
    updateMealFilters: (filters) =>
      set((state) => {
        state.mealFilters = filters;
      }),
  }),
  {
    name: "meals-store",
  },
);

export { useMealsStore };
