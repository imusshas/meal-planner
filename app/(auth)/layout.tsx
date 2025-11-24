import type { Metadata } from "next";
import { getSession } from "@/src/lib/get-session";
import { redirect } from "next/navigation";



export default async function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getSession();
  const user = session?.user;

  if (user) redirect("/client");

  return children;
}
