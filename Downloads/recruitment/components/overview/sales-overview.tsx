import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MetricCard } from "./metric-chart";
import { SalesChart } from "./sales-chart";

export function SalesOverview() {
  return (
    <Card className="p-6 bg-white h-[325px]">
      <div>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-semibold text-gray-900">
            Sales Overview
          </h2>
          <Button
            variant="outline"
            className="text-sm bg-transparent rounded-full"
          >
            View Transactions
          </Button>
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-gray-500 mb-6">
            Showing overview Jan 2022 - Sep 2022
          </p>

          <div className="flex gap-2 mb-6">
            <Button variant="ghost" size="sm" className="text-gray-600">
              1 Week
            </Button>
            <Button variant="ghost" size="sm" className="text-gray-600">
              1 Month
            </Button>
            <Button
              variant="default"
              size="sm"
              className="bg-blue-600 hover:bg-blue-700"
            >
              1 Year
            </Button>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <SalesChart />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <MetricCard
            title="Total Inflow"
            value="₦120,000,000.00"
            change="+2.5%"
            changeType="positive"
            color="blue"
          />
          <MetricCard
            title="MRR"
            value="₦50,000,000.00"
            change="+2.5%"
            changeType="positive"
            color="green"
          />
          <MetricCard
            title="Commission Revenue"
            value="₦200,000,000.00"
            change="+0.5%"
            changeType="positive"
            color="cyan"
          />
          <MetricCard
            title="GMV"
            value="₦100,000,000.00"
            change="-0.5%"
            changeType="negative"
            color="red"
          />
        </div>
      </div>
    </Card>
  );
}
