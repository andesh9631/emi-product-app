export default function EMIPlans({ price, plans }) {
  if (!plans || plans.length === 0) {
    return <p className="text-gray-500 mt-3">No EMI plans available</p>;
  }

  return (
    <div className="mt-4 space-y-4">
      {plans.map((plan, index) => {
        const monthlyAmount =
          plan.monthlyPayment || Math.round(price / plan.months);

        return (
          <div
            key={index}
            className="flex justify-between items-center border rounded-xl p-4 shadow-sm"
          >
            <div>
              <p className="font-semibold text-lg">
                ₹{monthlyAmount.toLocaleString()} x {plan.months} months
              </p>

              <p className="text-green-600 text-sm">
                Additional cashback of ₹{plan.cashback}
              </p>
            </div>

            <div className="text-gray-600">{plan.interestRate}% interest</div>
          </div>
        );
      })}

      {/* SIMPLE BUTTON BELOW EMI */}
      <button className="bg-blue-600 text-white px-6 py-2 rounded mt-4">
        Proceed with Selected Plan
      </button>
    </div>
  );
}
