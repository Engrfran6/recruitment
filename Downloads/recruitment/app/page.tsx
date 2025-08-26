import ListingTemplate from "@/components/listing/listing-template";
import OverviewTemplate from "@/components/overview/overview-template";
import Welcome from "@/components/welcome-box";

export default function Home() {
  const firstName = "Francis";

  const listings = [
    {
      name: "",
      badge: "",
      imageUrl: "/buildings/metric-item-1.png",
    },
    {
      name: "",
      badge: "",
      imageUrl: "/buildings/metric-item-2.png",
    },
    {
      name: "",
      badge: "",
      imageUrl: "/buildings/metric-item-3.png",
    },
  ];

  return (
    <div className="container flex flex-col h-full w-full pt-4 space-y-4">
      <Welcome firstName={firstName} />
      <div className="space-y-6">
        <OverviewTemplate />
        <ListingTemplate listings={listings} />
      </div>
    </div>
  );
}
