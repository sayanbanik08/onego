import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import LandingExperience from "@/components/LandingExperience";

export default async function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated } = await auth();

  if (isAuthenticated) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen w-full bg-[#000000] text-[#F5F5F5]">
      <LandingExperience />
      {children}
    </div>
  );
}
