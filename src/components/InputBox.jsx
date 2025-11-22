import React, {useId} from "react";

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChnage,
  currencyOptions = [],
  selectCurrency = "inr",
  amountDisable = false,
  currencyDisable = false,
  className = "",
}) {
    const amoutInputid = useId();
  return (
    <div
      className={`bg-white shadow-md border border-gray-200 p-4 rounded-2xl text-sm flex items-center justify-between gap-6 ${className}`}
    >
      {/* Left Side */}
      <div className="flex flex-col w-1/2">
        <label htmlFor={amoutInputid} className="text-gray-500 mb-1 font-medium tracking-wide">
          {label}
        </label>
        <input
          id={amoutInputid}
          disabled={amountDisable}
          value={amount}
          onChange={(e) => onAmountChange &&  onAmountChange(Number(e.target.value))}
          type="number"
          className="outline-none w-full bg-gray-50 px-4 py-2 rounded-lg border border-gray-200 
                     focus:ring-2 focus:ring-blue-400 transition text-base"
          placeholder="Enter amount"
        />
      </div>

      {/* Right Side */}
      <div className="flex flex-col w-1/2 text-right">
        <label className="text-gray-500 mb-1 font-medium tracking-wide">
          Currency Type
        </label>

        <select
        value={selectCurrency}
        onChange={(e)=> onCurrencyChnage && onCurrencyChnage(e.target.value)}
        disabled={currencyDisable}

          className="rounded-lg px-4 py-2 bg-gray-50 border border-gray-200 cursor-pointer outline-none 
                     focus:ring-2 focus:ring-blue-400 transition text-base w-full"
        >
          selectCurrency
        {currencyOptions.map((currency)=>(
            <option key={currency} value={currency}>{currency}</option>
        ))}
        </select>
      </div>
    </div>
  );
}

export default InputBox;
