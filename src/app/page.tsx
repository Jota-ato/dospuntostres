import { Header } from "@/shared/components/sections/header";
import { Memories } from "@/shared/components/sections/memories";

export default function Home() {
  return (
    <div className="space-y-4">
      <Header />
      <Memories />
    </div>
  );
}
