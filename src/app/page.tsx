import { Header } from "@/shared/components/sections/header";
import { Memories } from "@/shared/components/sections/memories";
import { Dreams } from "@/shared/components/sections/dreams";

export default function Home() {
  return (
    <div className="space-y-8">
      <Header />
      <Memories />
      <Dreams />
    </div>
  );
}
