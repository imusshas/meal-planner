import { getSession } from "@/src/lib/get-session";
import { forbidden, redirect } from "next/navigation";
import { ReactNode } from "react";

type AdminLayoutProps = {
  children: ReactNode;
};

export default async function AdminLayout({ children }: AdminLayoutProps) {
  const session = await getSession();
  const user = session?.user;

  if (!user) {
    redirect("/sign-in");
  }

  if (user.role !== "ADMIN") {
    forbidden();
  }
  return children;
}
