import React from "react";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "../../api/auth/[...nextauth]/route";

export default async function ClassRepLogin() {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "CLASS_REP") {
    redirect("/auth/signin");
  }
  return <div>Class Rep Dashboard Placeholder</div>;
}
