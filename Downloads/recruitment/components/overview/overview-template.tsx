import ListingOverview from "./listing-overview";
import { SalesOverview } from "./sales-overview";
import UserOverview from "./user-overview";

const OverviewTemplate = () => {
  return (
    <div className="grid grid-cols-3 gap-6">
      <div className="col-span-2">
        <SalesOverview />
      </div>

      <div className="space-y-4 col-span-1">
        <ListingOverview />
        <UserOverview />
      </div>
    </div>
  );
};
export default OverviewTemplate;
