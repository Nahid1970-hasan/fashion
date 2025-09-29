import Homepage from "@/components/Homepage/Homepage";

export default async function Home() {

  return (
    <main className="bg-base-100">
      <Homepage hotels={[]} hotelList={[]} />
    </main>
  );
}
