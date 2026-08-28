import React, { useState } from 'react';
import { ESTIMATE_ITEMS } from '../data/dentalData';
import { TreatmentEstimateItem } from '../types';
import { Calculator, CheckCircle2, ArrowRight, ShieldCheck, Sparkles, CreditCard } from 'lucide-react';

interface CostEstimatorProps {
  onBookTreatment: (name: string) => void;
}

export const CostEstimator: React.FC<CostEstimatorProps> = ({ onBookTreatment }) => {
  const [selectedItems, setSelectedItems] = useState<string[]>(['est-1', 'est-3']);
  const [emiTenure, setEmiTenure] = useState<number>(6);

  const toggleItem = (id: string) => {
    if (selectedItems.includes(id)) {
      if (selectedItems.length > 1) {
        setSelectedItems(selectedItems.filter((i) => i !== id));
      }
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  const selectedObjects = ESTIMATE_ITEMS.filter((item) => selectedItems.includes(item.id));
  const totalMin = selectedObjects.reduce((acc, item) => acc + item.minCost, 0);
  const totalMax = selectedObjects.reduce((acc, item) => acc + item.maxCost, 0);
  const avgTotal = Math.round((totalMin + totalMax) / 2);
  const monthlyEmi = Math.round(avgTotal / emiTenure);

  return (
    <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-teal-100 text-teal-900 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Transparent Pricing & Zero Surprises
            </span>
            <span className="text-xs font-semibold text-slate-500">• 0% Interest EMI Available</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-serif text-slate-950 tracking-tight">
            Treatment Cost & EMI Estimator
          </h2>
          <p className="text-slate-600 text-sm mt-1 max-w-2xl">
            Select treatments below to calculate an estimated cost range and check easy monthly installment options.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Item Selection Grid */}
        <div className="lg:col-span-7 space-y-3">
          <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Select Dental Procedures
            </h3>

            {ESTIMATE_ITEMS.map((item) => {
              const isChecked = selectedItems.includes(item.id);
              return (
                <div
                  key={item.id}
                  id={`estimate-item-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                    isChecked
                      ? 'bg-teal-50/80 border-teal-600 ring-1 ring-teal-600 shadow-xs'
                      : 'bg-slate-50 border-slate-200 hover:border-teal-300'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                      isChecked ? 'bg-teal-700 text-white' : 'border border-slate-300 bg-white'
                    }`}>
                      {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase text-teal-800 tracking-wider">
                        {item.category}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                        {item.name}
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs sm:text-sm font-extrabold text-teal-900 block">
                      ₹{item.minCost.toLocaleString('en-IN')} – ₹{item.maxCost.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {item.units}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Calculated Summary Bento Card */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-teal-950 text-white rounded-3xl p-6 sm:p-7 border border-teal-900 shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-teal-800/80">
                <div className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-teal-400" />
                  <h3 className="font-bold text-base font-serif text-white">Estimated Summary</h3>
                </div>
                <span className="text-xs text-teal-300 font-bold bg-teal-900 px-2.5 py-1 rounded-full border border-teal-700">
                  {selectedItems.length} {selectedItems.length === 1 ? 'Procedure' : 'Procedures'} Selected
                </span>
              </div>

              {/* Items breakdown list */}
              <div className="py-4 space-y-2 max-h-48 overflow-y-auto pr-1">
                {selectedObjects.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-xs">
                    <span className="text-teal-200/90 truncate max-w-[200px]">{item.name}</span>
                    <span className="font-mono text-teal-100 font-semibold">
                      ₹{item.minCost.toLocaleString('en-IN')} - ₹{item.maxCost.toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>

              {/* Grand Total */}
              <div className="p-4 bg-teal-900/90 rounded-2xl border border-teal-700/70 my-3">
                <span className="text-[10px] uppercase font-bold text-teal-300 tracking-wider block">
                  Total Estimated Range
                </span>
                <div className="text-2xl sm:text-3xl font-extrabold text-white mt-1 font-serif">
                  ₹{totalMin.toLocaleString('en-IN')} – ₹{totalMax.toLocaleString('en-IN')}
                </div>
                <p className="text-[11px] text-teal-200/70 mt-1">
                  *Exact cost confirmed during clinical examination by Dr. Deepak. No hidden fees.
                </p>
              </div>

              {/* 0% Interest EMI Simulation */}
              <div className="pt-3 border-t border-teal-800/80 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-teal-200 flex items-center gap-1.5">
                    <CreditCard className="w-3.5 h-3.5 text-teal-400" />
                    0% Interest Monthly EMI:
                  </span>
                  <div className="flex gap-1">
                    {[3, 6, 12].map((tenure) => (
                      <button
                        key={tenure}
                        onClick={() => setEmiTenure(tenure)}
                        className={`px-2 py-0.5 rounded-lg text-[10px] font-bold transition-all ${
                          emiTenure === tenure
                            ? 'bg-teal-400 text-teal-950 font-extrabold'
                            : 'bg-teal-900 text-teal-300 border border-teal-800'
                        }`}
                      >
                        {tenure}M
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-teal-300/80">Monthly for {emiTenure} months:</span>
                  <span className="text-lg font-bold text-amber-300 font-mono">
                    ₹{monthlyEmi.toLocaleString('en-IN')}/month
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-teal-800">
              <button
                onClick={() => onBookTreatment(selectedObjects[0]?.name || 'Dental Consultation')}
                className="w-full bg-teal-500 hover:bg-teal-400 text-teal-950 font-bold py-3.5 rounded-2xl text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.01]"
              >
                <span>Book Priority Consultation for This Estimate</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-slate-100 rounded-2xl p-4 border border-slate-200/80 flex items-center gap-3 text-xs text-slate-700">
            <ShieldCheck className="w-5 h-5 text-teal-700 shrink-0" />
            <span>
              All major credit/debit cards, UPI (GPay, PhonePe, Paytm), and Bajaj Finserv Health EMI accepted.
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
