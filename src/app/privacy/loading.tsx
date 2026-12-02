import { PrivacySkeleton } from "@/components/PrivacySkeleton";
import { Navbar } from "@/components/Navbar";

export default function PrivacyLoading() {
  return (
    <>
      <main className="flex-1 px-4 pb-28 pt-5 sm:px-6">
        <PrivacySkeleton />
      </main>

      <Navbar />
    </>
  );
}
