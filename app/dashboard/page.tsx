import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  // const license = await prisma.licenseKey.findFirst({
  //   where: {
  //     email: session.user.email,
  //     plan: "pro_yearly",
  //     valid: true,
  //   },
  // });
  //
  // if (!license) redirect("/login?error=no_license");

  return (
    <div>
      <h1>Welcome {session.user.email}</h1>
      <p>You are logged in.</p>
    </div>
  );
}
