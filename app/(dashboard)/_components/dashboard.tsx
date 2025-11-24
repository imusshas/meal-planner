import { DashboardCollapsible } from "@/app/(dashboard)/_components/dashboard-collapsible";
import { User } from "@/src/lib/auth";
import { ReactNode } from "react";

type DashboardProps = {
  children: ReactNode;
  user: User;
};

export async function Dashboard({ children, user }: DashboardProps) {
  return <DashboardCollapsible user={user}>{children}</DashboardCollapsible>;
}
