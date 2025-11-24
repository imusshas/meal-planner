import { MealCards } from "@/app/(dashboard)/client/_components/meal-cards";
import { MealFilters } from "@/app/(dashboard)/client/_components/meal-filters";
import { MealFormDialog } from "@/app/(dashboard)/client/_components/meal-form-dialog";
import { getSession } from "@/src/lib/get-session";
import { forbidden, redirect } from "next/navigation";

export default async function ClientPage() {
  const session = await getSession();
  const user = session?.user;
  if (!user) {
    redirect("/sign-in");
  }

  if (user.role !== "USER") {
    forbidden();
  }
  return (
    <>
      <div className="flex justify-between">
        <MealFilters user={user} />
        <MealFormDialog user={user} />
      </div>
      <MealCards user={user} />
    </>
  );
}
