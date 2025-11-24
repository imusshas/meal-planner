import { UpdateCategorySchemaType } from "@/app/(dashboard)/admin/foods-management/categories/_types/category-schema";
import { createStore } from "@/stores/create-store";

type State = {
  selectedCategory: UpdateCategorySchemaType | null;
  categoryDialogOpen: boolean;
};

type Actions = {
  updateSelectedCategory: (category: State["selectedCategory"]) => void;
  updateCategoryDialogOpen: (is: State["categoryDialogOpen"]) => void;
};

type Store = State & Actions;

const useCategoriesStore = createStore<Store>(
  (set) => ({
    selectedCategory: null,
    updateSelectedCategory: (category) =>
      set((state) => {
        state.selectedCategory = category;
      }),
    categoryDialogOpen: false,
    updateCategoryDialogOpen: (is) =>
      set((state) => {
        state.categoryDialogOpen = is;
      }),
  }),
  {
    name: "categories-store",
  },
);

export { useCategoriesStore };
