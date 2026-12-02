import { HomeSkeleton } from "@/components/HomeSkeleton";
import { Navbar } from "@/components/Navbar";

export default function MusicLoading() {
  return (
    <>
      <main className="flex-1 px-4 pb-28 pt-5 sm:px-6 lg:px-8">
        <HomeSkeleton />
      </main>

      <Navbar activeMode="music" />
    </>
  );
}
