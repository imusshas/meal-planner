import {
  foodFiltersDefaultValues,
  FoodFiltersSchema,
} from "@/app/(dashboard)/admin/foods-management/foods/_types/food-filters-schema";
import { UpdateFoodSchemaType } from "@/app/(dashboard)/admin/foods-management/foods/_types/food-schema";
import { createStore } from "@/stores/create-store";

type State = {
  selectedFood: UpdateFoodSchemaType | null;
  foodDialogOpen: boolean;
  foodFilters: FoodFiltersSchema;
  foodFiltersDrawerOpen: boolean;
};

type Actions = {
  updateSelectedFood: (category: State["selectedFood"]) => void;
  updateFoodDialogOpen: (is: State["foodDialogOpen"]) => void;
  updateFoodFilters: (filters: State["foodFilters"]) => void;
  updateFoodFiltersDrawerOpen: (is: State["foodFiltersDrawerOpen"]) => void;
  updateFoodFiltersPage: (action: "prev" | "next" | number) => void;
  updateFoodFiltersSearch: (search: State["foodFilters"]["search"]) => void;
};

type Store = State & Actions;

const useFoodsStore = createStore<Store>(
  (set) => ({
    selectedFood: null,
    updateSelectedFood: (food) =>
      set((state) => {
        state.selectedFood = food;
      }),
    foodDialogOpen: false,
    updateFoodDialogOpen: (is) =>
      set((state) => {
        state.foodDialogOpen = is;
      }),
    foodFilters: foodFiltersDefaultValues,
    updateFoodFilters: (filters) =>
      set((state) => {
        state.foodFilters = filters;
      }),
    foodFiltersDrawerOpen: false,
    updateFoodFiltersDrawerOpen: (is) =>
      set((state) => {
        state.foodFiltersDrawerOpen = is;
      }),
    updateFoodFiltersPage: (action) =>
      set((state) => {
        const currentPage = state.foodFilters.page;
        if (action === "next") {
          return {
            foodFilters: {
              ...state.foodFilters,
              page: currentPage + 1,
            },
          };
        } else if (action === "prev") {
          return {
            foodFilters: {
              ...state.foodFilters,
              page: Math.min(currentPage - 1, 1),
            },
          };
        } else if (typeof action === "number") {
          return {
            foodFilters: {
              ...state.foodFilters,
              page: action,
            },
          };
        }
      }),
    updateFoodFiltersSearch: (search) =>
      set((state) => {
        state.foodFilters.search = search;
      }),
  }),
  {
    name: "foods-store",
    excludeFromPersist: ["foodFilters"],
  },
);

export { useFoodsStore };
