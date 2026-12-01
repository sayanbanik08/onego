import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import LandingExperience from "@/components/LandingExperience";
import MobileBottomBar from "@/components/MobileBottomBar/App";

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
      <MobileBottomBar />
    </div>
  );
}
