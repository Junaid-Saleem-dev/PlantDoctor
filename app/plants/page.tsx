import { Navbar } from "@/components/navbar";
import { mockPlants } from "@/lib/mock";
import { PlantsBrowser } from "@/components/plants/PlantsBrowser";

export default function PlantsPage() {
  const plants = mockPlants; // TODO: replace with Firestore fetch
  return (
    <div className="pb-24">
      <Navbar />
      <main className="mx-auto mt-6 w-full max-w-6xl px-4 md:px-6">
        <h1 className="mb-4 ios-title-lg">My Plants</h1>
        <PlantsBrowser plants={plants} />
      </main>
    </div>
  );
}


