import { AboutSkeleton } from "@/components/AboutSkeleton";
import { Navbar } from "@/components/Navbar";

export default function AboutLoading() {
  return (
    <>
      <main className="flex-1 px-4 pb-28 pt-5 sm:px-6">
        <AboutSkeleton />
      </main>

      <Navbar />
    </>
  );
}
