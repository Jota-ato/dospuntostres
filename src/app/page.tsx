import { Header } from "@/shared/components/sections/header";
import { Memories } from "@/shared/components/sections/memories";
import { Dreams } from "@/shared/components/sections/dreams";
import { Footer } from "@/shared/components/sections/footer";

export default function Home() {
  return (
    <div className="space-y-12">
      <Header />
      <Memories />
      <Dreams />
      <Footer />
    </div>
  );
}
