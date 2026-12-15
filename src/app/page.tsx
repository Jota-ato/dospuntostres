import { Header } from "@/shared/components/page/header";
import { Memories } from "@/shared/components/page/memories";

export default function Home() {
  return (
    <div className="space-y-4">
      <Header />
      <Memories />
    </div>
  );
}
