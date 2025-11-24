import { DashboardCollapsible } from "@/app/(dashboard)/_components/dashboard-collapsible";
import { RouteGroupType } from "@/app/(dashboard)/_types";
import { getSession } from "@/src/lib/get-session";
import { Apple, Boxes, Ruler, Utensils } from "lucide-react";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

const ADMIN_ROUTE_GROUPS: RouteGroupType[] = [
  {
    group: "Foods Management",
    items: [
      {
        href: "/admin/foods-management/foods",
        label: "Foods",
        icon: <Apple className="mr-2 size-3" />,
      },

      {
        href: "/admin/foods-management/categories",
        label: "Categories",
        icon: <Boxes className="mr-2 size-3" />,
      },

      {
        href: "/admin/foods-management/serving-units",
        label: "Serving Units",
        icon: <Ruler className="mr-2 size-3" />,
      },
    ],
  },
];

const CLIENT_ROUTE_GROUPS: RouteGroupType[] = [
  {
    group: "Meal Management",
    items: [
      {
        href: "/client",
        label: "Meals",
        icon: <Utensils className="mr-2 size-3" />,
      },
    ],
  },
];

type DashboardLayoutProps = {
  children: ReactNode;
};

export default async function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  const session = await getSession();
  const user = session?.user;

  if (!user) {
    redirect("/sign-in");
  }

  if (user.role === "ADMIN") {
    return (
      <DashboardCollapsible
        title="Admin Dashboard"
        user={user}
        routeGroups={ADMIN_ROUTE_GROUPS}
      >
        {children}
      </DashboardCollapsible>
    );
  }

  return (
    <DashboardCollapsible
      title="Dashboard"
      user={user}
      routeGroups={CLIENT_ROUTE_GROUPS}
    >
      {children}
    </DashboardCollapsible>
  );
}
