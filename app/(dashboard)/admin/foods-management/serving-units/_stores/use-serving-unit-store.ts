import { UpdateServingUnitSchemaType } from "@/app/(dashboard)/admin/foods-management/serving-units/_types/serving-unit-schema";
import { createStore } from "@/stores/create-store";

type State = {
  selectedServingUnit: UpdateServingUnitSchemaType | null;
  servingUnitDialogOpen: boolean;
};

type Actions = {
  updateSelectedServingUnit: (id: State["selectedServingUnit"]) => void;
  updateServingUnitDialogOpen: (is: State["servingUnitDialogOpen"]) => void;
};

type Store = State & Actions;

const useServingUnitsStore = createStore<Store>(
  (set) => ({
    selectedServingUnit: null,
    updateSelectedServingUnit: (servingUnit) =>
      set((state) => {
        state.selectedServingUnit = servingUnit;
      }),
    servingUnitDialogOpen: false,
    updateServingUnitDialogOpen: (is) =>
      set((state) => {
        state.servingUnitDialogOpen = is;
      }),
  }),
  {
    name: "serving-units-store",
  },
);

export { useServingUnitsStore };
