import { Building2, ChevronRight } from "lucide-react";

const UserOverview = () => {
  return (
    <div className="w-full border rounded-lg h-[152px] bg-white">
      <div className="bg-[#F9FAFB] border-b">
        <div className="flex items-center justify-between p-3">
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-blue-600" />
            <h3 className="text-gray-900 text-sm font-medium">
              Users Overview
            </h3>
          </div>
          <button className="text-sm text-blue-600 hover:text-blue-700">
            View all <ChevronRight className="inline h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3  p-4">
        <div className="flex flex-col gap-2">
          <span className="text-sm text-gray-600">Total</span>
          <span className="text-2xl font-bold text-gray-900">20.7k</span>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm text-gray-600">Riders</span>
          <span className="text-2xl font-bold text-gray-900">8.5k</span>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm text-gray-600">Subscribers</span>
          <span className="text-2xl font-bold text-gray-900">7.5k</span>
        </div>
      </div>
    </div>
  );
};
export default UserOverview;
