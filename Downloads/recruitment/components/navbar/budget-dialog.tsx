import Image from "next/image";

interface BudgetDialogProps {
  budget: {
    title: string;
    desc: string;
    icon: string;
  }[];
  handleCloseBudgetDialog: () => void;
  isBudgetDialogOpen: boolean;
}

const BudgetDialog = ({
  budget,
  isBudgetDialogOpen,
  handleCloseBudgetDialog,
}: BudgetDialogProps) => {
  return (
    <div>
      {isBudgetDialogOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div
            className="absolute inset-0 bg-black opacity-20"
            onClick={handleCloseBudgetDialog}
          />

          <div className="bg-white rounded-lg shadow-lg max-w-[438px] h-max relative z-10">
            <div>
              <Image
                src="/budget/media.png"
                alt="budget-image"
                width={100}
                height={100}
                className="w-full object-fit rounded-t-lg"
              />
            </div>
            <div className="flex flex-col gap-[23px] px-[47px] py-6">
              {budget.map((item) => (
                <div key={item.title} className="flex items-center">
                  <div className="size-6 flex-shrink-0">
                    <Image
                      src={item.icon}
                      alt={item.title}
                      width={100}
                      height={100}
                    />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-[16px] font-semibold mb-1">
                      {item.title}
                    </h3>
                    <p className="text-[12px] text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}

              <button className="w-full !py-3 rounded-full text-[16px] font-medium bg-[#18181B] hover:opacity-90 text-white">
                Create Budget
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default BudgetDialog;
