"use client";
import { useState } from "react";
export default function Home() {
  const [bill, setBill] = useState("");
  const [tipPercent, setTipPercent] = useState(0);
  const [tipTotal, setTipTotal] = useState("0.00");
  const [billTotal, setBillTotal] = useState("0.00");
  const handleBillChange = (e: any) => {
    setBill(e.target.value);
    setTipTotal("0.00");
    setBillTotal("0.00");
  }
  const calculateTip = () => {
    let billValue = parseFloat(bill);
    if (isNaN(billValue)) {
      alert("กรุณาใส่จำนวนเงิน");
      return;
    }
    let tip = 0;
    if (tipPercent === 5) {
      tip = billValue * 0.05;
    }
    let total = billValue + tip;
    setTipTotal(tip.toFixed(2));
    setBillTotal(total.toFixed(2));
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-6">
    
      <div className="backdrop-blur-xl bg-white/20 border border-white/30 shadow-2xl rounded-3xl p-10 w-[900px] max-w-full">
       
        <h1 className="text-5xl font-extrabold text-black text-center mb-10 tracking-wide">
          Tip Calculator
        </h1>
        <div className="grid md:grid-cols-2 gap-10">
        
          <div className="space-y-8">
            
            <div>
              <p className="text-white text-lg mb-2">Bill</p>
              <input
                type="number"
                value={bill}
                onChange={handleBillChange}
                placeholder="Enter your bill..."
                className="w-full p-4 rounded-xl bg-white/80 text-gray-800 text-xl outline-none focus:ring-4 focus:ring-pink-300"
              />
            </div>
            
            <div>
              <p className="text-white text-lg mb-2">Tip</p>
              <button
                onClick={() => setTipPercent(tipPercent === 5 ? 0 : 5)}
                className={`w-full p-4 rounded-xl text-xl font-bold transition-all duration-300
                ${tipPercent === 5
                  ? "bg-emerald-400 text-white scale-105 shadow-xl"
                  : "bg-white/70 hover:bg-white text-gray-800"}`}
              >
                5% Tip
              </button>
            </div>
            
            <button
              onClick={calculateTip}
              className="w-full p-5 rounded-xl text-2xl font-bold bg-black text-white hover:bg-gray-900 transition-all active:scale-95"
            >
              Calculate
            </button>
          </div>
          
          <div className="space-y-8">
            
            <div className="bg-white/80 rounded-2xl p-6 text-center shadow-lg">
              <p className="text-gray-500 text-lg">Tip Total</p>
              <h2 className="text-4xl font-extrabold text-pink-600 mt-2">
                {tipTotal} ฿
              </h2>
            </div>
            
            <div className="bg-white/80 rounded-2xl p-6 text-center shadow-lg">
              <p className="text-gray-500 text-lg">Bill Total</p>
              <h2 className="text-5xl font-extrabold text-indigo-600 mt-2">
                {billTotal} ฿
              </h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}