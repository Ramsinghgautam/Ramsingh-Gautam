/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { 
  Calculator, 
  AlertTriangle, 
  ShieldCheck, 
  CornerDownRight, 
  Save, 
  Check,
  CreditCard,
  Lock,
  CheckCircle2,
  User,
  Phone,
  Mail
} from "lucide-react";

export default function InteractiveCalculator() {
  const { filmRoles, investorLvl1, specialInvestorLvl3, savePlan, savedPlans, addPayment, payments = [] } = useApp();
  const [activeTab, setActiveTab] = useState<"roles" | "deductions" | "plots">("roles");
  const [planSavedStatus, setPlanSavedStatus] = useState(false);
  const [planTitleInput, setPlanTitleInput] = useState("");

  // Razorpay states for Calculator
  const [calcPayerName, setCalcPayerName] = useState("");
  const [calcPayerPhone, setCalcPayerPhone] = useState("");
  const [calcPayerEmail, setCalcPayerEmail] = useState("");
  const [calcIsProcessingPay, setCalcIsProcessingPay] = useState(false);
  const [calcPaymentSuccessData, setCalcPaymentSuccessData] = useState<{ id: string; amount: number; purpose: string } | null>(null);

  // State for Roles
  const [selectedRole, setSelectedRole] = useState(filmRoles[3]?.id || "1"); // default to artist

  // State for Deductions (Table 1)
  const [selectedInvestorLvl, setSelectedInvestorLvl] = useState(investorLvl1[0]?.id || "1");
  const [elapsedDays, setElapsedDays] = useState<number>(0);

  // State for Special Investors (Table 3)
  const [selectedSpecLvl, setSelectedSpecLvl] = useState(specialInvestorLvl3[0]?.id || "1");
  const [plotArea, setPlotArea] = useState<number>(1000); // default 1000 sqft

  // 1. Fetch Selected Role Details
  const currentRole = filmRoles.find(r => r.id === selectedRole) || filmRoles[0];

  // 2. Calculate Table 1 Deduction Simulation
  const currentLvl1 = investorLvl1.find(l => l.id === selectedInvestorLvl) || investorLvl1[0];

  const simulateDeduction = () => {
    if (!currentLvl1) return { initial: 0, current: 0, deductionAmount: 0, floor: 0, formulaStr: "" };

    const initialPct = parseFloat(currentLvl1.initialCommission);
    const floorPct = parseFloat(currentLvl1.minThreshold);
    
    let parsedDailyRate = 2.7;
    if (currentLvl1.level === "कोपार्टनर") parsedDailyRate = 2.7;
    else if (currentLvl1.level === "काउंसलर") parsedDailyRate = 2.4;
    else if (currentLvl1.level === "डीलरशिप") parsedDailyRate = 2.1;
    else if (currentLvl1.level === "डिस्ट्रीब्यूटरशिप") parsedDailyRate = 1.8;
    else if (currentLvl1.level === "मेंटरशिप") parsedDailyRate = 1.5;
    else if (currentLvl1.level === "लीडरशिप") parsedDailyRate = 1.2;
    else if (currentLvl1.level === "सेल्समैन") parsedDailyRate = 0.9;

    const deductionFactor = (parsedDailyRate / 100) * elapsedDays;
    const rawCurrentPct = initialPct * (1 - deductionFactor);
    const finalPct = Math.max(floorPct, rawCurrentPct);

    return {
      initial: initialPct,
      current: parseFloat(finalPct.toFixed(2)),
      deductionAmount: parseFloat((initialPct - finalPct).toFixed(2)),
      floor: floorPct,
      dailyRate: parsedDailyRate,
      formulaStr: `वर्तमान कमीशन = प्रारंभिक (${initialPct}%) - [प्रारंभिक (${initialPct}%) × ${parsedDailyRate}% × ${elapsedDays} दिन]`,
    };
  };

  const deductionResult = simulateDeduction();

  // 3. Calculate Special Investor Plot Pricing (Table 3)
  const currentSpecLvl = specialInvestorLvl3.find(l => l.id === selectedSpecLvl) || specialInvestorLvl3[0];
  const calculatePlotPricing = () => {
    if (!currentSpecLvl) return { rate: 0, total: 0, commPct: 0, commMax: 0 };
    const rate = currentSpecLvl.sqftRate;
    const total = rate * plotArea;
    const commPct = parseFloat(currentSpecLvl.commissionOrBonus);
    const commMax = (total * commPct) / 100;

    return {
      rate,
      total,
      commPct,
      commMax,
    };
  };

  const plotPricingResult = calculatePlotPricing();

  const handleSavePlan = () => {
    let title = "";
    let summary = "";
    let calcParams = {};

    if (activeTab === "roles") {
      title = planTitleInput.trim() || `${currentRole?.role || "भूमिका"} योजना`;
      summary = `भूमिका: ${currentRole?.role || ""}, फीस: ₹${currentRole?.fee.toLocaleString("en-IN")}`;
      calcParams = { roleId: selectedRole, fee: currentRole?.fee };
    } else if (activeTab === "deductions") {
      title = planTitleInput.trim() || `${currentLvl1?.level || "स्तर"} कटौती योजना`;
      summary = `स्तर: ${currentLvl1?.level || ""}, दिन: ${elapsedDays} दिन, लागू कमीशन: ${deductionResult.current}% (प्रारंभिक: ${deductionResult.initial}%)`;
      calcParams = { lvlId: selectedInvestorLvl, elapsedDays, resultPct: deductionResult.current };
    } else {
      title = planTitleInput.trim() || `${currentSpecLvl?.level || "विशेष इनवेस्टर"} योजना`;
      summary = `विशेष स्तर: ${currentSpecLvl?.level || ""}, आकार: ${plotArea} वर्गफुट, दर: ₹${plotPricingResult.rate}/वर्गफुट, अधिकतम कमीशन: ₹${plotPricingResult.commMax.toLocaleString("en-IN")}`;
      calcParams = { specLvlId: selectedSpecLvl, plotArea, totalVal: plotPricingResult.total, commMax: plotPricingResult.commMax };
    }

    savePlan({
      title,
      type: activeTab,
      summary,
      calcParams
    });

    setPlanSavedStatus(true);
    setPlanTitleInput("");
    setTimeout(() => {
      setPlanSavedStatus(false);
    }, 2500);
  };

  const handleCalcPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!calcPayerName || !calcPayerPhone || !calcPayerEmail) {
      alert("कृपया भुगतानकर्ता का नाम, मोबाइल नंबर और ईमेल भरें।");
      return;
    }

    let actualAmount = 5000;
    let purposeText = "";

    if (activeTab === "roles") {
      actualAmount = currentRole?.fee || 5000;
      purposeText = `फ़िल्म कोर्स / भूमिका फ़ीस बुकिंग: ${currentRole?.role}`;
    } else if (activeTab === "deductions") {
      actualAmount = 11000;
      purposeText = `कोपार्टनर/इनवेस्टर-1 बुकिंग टोकन: ${currentLvl1?.level}`;
    } else {
      actualAmount = 51000;
      purposeText = `विशेष इनवेस्टर-3 प्लॉट बुकिंग टोकन: ${currentSpecLvl?.level} (क्षेत्र: ${plotArea} Sq.Ft.)`;
    }

    setCalcIsProcessingPay(true);

    try {
      // Load Razorpay script dynamically
      const loadScript = () => {
        return new Promise((resolve) => {
          if ((window as any).Razorpay) {
            resolve(true);
            return;
          }
          const script = document.createElement("script");
          script.src = "https://checkout.razorpay.com/v1/checkout.js";
          script.onload = () => resolve(true);
          script.onerror = () => resolve(false);
          document.body.appendChild(script);
        });
      };

      const res = await loadScript();
      if (!res) {
        alert("रेज़रपे गेटवे लोड करने में विफल। कृपया अपना इंटरनेट कनेक्शन जांचें।");
        setCalcIsProcessingPay(false);
        return;
      }

      // Open Razorpay options
      const options = {
        key: "rzp_test_TBtkCbuIG4GGbi",
        amount: actualAmount * 100, // amount in paisa
        currency: "INR",
        name: "Vigya Paurush Motion Pictures",
        description: purposeText,
        image: "https://rltxkipjqikycyrkbffh.supabase.co/storage/v1/object/public/assets/logo.png",
        handler: async function (response: any) {
          const payId = response.razorpay_payment_id;
          if (addPayment) {
            await addPayment({
              paymentId: payId,
              amount: actualAmount,
              purpose: purposeText,
              payerName: calcPayerName,
              payerPhone: calcPayerPhone,
              payerEmail: calcPayerEmail
            });
          }

          setCalcPaymentSuccessData({
            id: payId,
            amount: actualAmount,
            purpose: purposeText
          });

          // Reset payment form details
          setCalcPayerName("");
          setCalcPayerPhone("");
          setCalcPayerEmail("");
          setCalcIsProcessingPay(false);
        },
        prefill: {
          name: calcPayerName,
          contact: calcPayerPhone,
          email: calcPayerEmail
        },
        theme: {
          color: "#f59e0b" // amber-500
        },
        modal: {
          ondismiss: function () {
            setCalcIsProcessingPay(false);
          }
        }
      };

      const rzp1 = new (window as any).Razorpay(options);
      rzp1.on('payment.failed', function (response: any) {
        alert("भुगतान विफल रहा: " + response.error.description);
        setCalcIsProcessingPay(false);
      });
      rzp1.open();
    } catch (err: any) {
      console.error(err);
      alert("भुगतान प्रक्रिया शुरू करने में त्रुटि: " + (err.message || err));
      setCalcIsProcessingPay(false);
    }
  };


  return (
    <section className="bg-slate-50 py-16 px-6 border-b border-slate-200 print:hidden">
      <div className="max-w-4xl mx-auto">
        
        {/* Title */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-amber-500 text-slate-950 rounded">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight uppercase">
              विज्ञ पौरुष व्यावसायिक सिमुलेटर (Interactive Simulator)
            </h2>
            <p className="text-slate-500 text-xs mt-1">
              दस्तावेज में वर्णित विभिन्न दरों, कटौतियों और शुल्कों को समझने के लिए एक सरल सिमुलेशन टूल।
            </p>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-slate-200 mb-6">
          <button
            onClick={() => setActiveTab("roles")}
            className={`py-2.5 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
              activeTab === "roles"
                ? "border-amber-500 text-slate-900 font-bold"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            फ़िल्म कार्य & फीस
          </button>
          <button
            onClick={() => setActiveTab("deductions")}
            className={`py-2.5 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
              activeTab === "deductions"
                ? "border-amber-500 text-slate-900 font-bold"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            इनवेस्टर्स & कटौती सिमुलेशन
          </button>
          <button
            onClick={() => setActiveTab("plots")}
            className={`py-2.5 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
              activeTab === "plots"
                ? "border-amber-500 text-slate-900 font-bold"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            विशेष इनवेस्टर गणना
          </button>
        </div>

        {/* Tab Contents */}
        <div className="bg-white p-6 md:p-8 rounded border border-slate-200 shadow-sm border-l-2 border-l-amber-500">
          
          {/* TAB 1: ROLES & FEES */}
          {activeTab === "roles" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                    प्रशिक्षण भूमिका चुनें (Select Role)
                  </label>
                  <select
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500 font-medium"
                  >
                    {filmRoles.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.role} (₹{r.fee.toLocaleString("en-IN")})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Calculation Outputs */}
                <div className="p-5 rounded bg-slate-50 border border-slate-200 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">निर्धारित ऑनलाइन प्रोडक्ट शुल्क</span>
                    <h3 className="text-xl font-bold text-slate-900 font-mono mt-1">
                      ₹{currentRole?.fee.toLocaleString("en-IN")}
                    </h3>
                  </div>
                  
                  <div className="mt-4 pt-3 border-t border-slate-200 flex items-center gap-1.5 text-xs text-slate-500">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>कौशल प्रशिक्षण व व्यावसायिक कोर्सेज शामिल हैं।</span>
                  </div>
                </div>
              </div>

              {/* Informative disclaimers */}
              <div className="p-4 rounded bg-amber-50 border border-amber-200/50 text-xs text-amber-900 space-y-1.5 border-l-2 border-l-amber-500">
                <p className="font-bold flex items-center gap-1 uppercase text-[10px]">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>महत्वपूर्ण विधिक स्पष्टीकरण:</span>
                </p>
                <p className="text-slate-700 leading-relaxed text-[11px]">
                  यह शुल्क ऑनलाइन प्रोडक्ट (शिक्षा/प्रशिक्षण अवधारणा) के लिए है। इस शुल्क के भुगतान मात्र से फिल्मों में किसी भूमिका की शत-प्रतिशत गारंटी नहीं मिलती। फिल्म भूमिकाएँ प्रतिभागी की योग्यता, संचित अंकों और निर्देशक चयन के अधीन होती हैं।
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: DEDUCTION SYSTEM */}
          {activeTab === "deductions" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                      स्तर चुनें (Select Level)
                    </label>
                    <select
                      value={selectedInvestorLvl}
                      onChange={(e) => setSelectedInvestorLvl(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500 font-medium"
                    >
                      {investorLvl1.map((l) => (
                        <option key={l.id} value={l.id}>
                          {l.level} ({l.initialCommission})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                      कटौती के दिन (Days elapsed since start)
                    </label>
                    <div className="flex gap-2 items-center">
                      <input
                        type="range"
                        min="0"
                        max="60"
                        value={elapsedDays}
                        onChange={(e) => setElapsedDays(parseInt(e.target.value))}
                        className="w-full accent-amber-500 cursor-pointer"
                      />
                      <span className="font-mono text-xs font-bold bg-white px-2.5 py-1 rounded border border-slate-200 shrink-0">
                        {elapsedDays} दिन
                      </span>
                    </div>
                  </div>
                </div>

                {/* Outputs */}
                <div className="p-5 rounded bg-slate-50 border border-slate-200 space-y-4">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500 font-bold">प्रारंभिक कमीशन:</span>
                    <span className="font-bold text-slate-900 bg-white border border-slate-200 px-2 py-0.5 rounded">{deductionResult.initial}%</span>
                  </div>

                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500 font-bold">कटौती दर:</span>
                    <span className="font-bold text-rose-600 font-mono">{deductionResult.dailyRate}% प्रतिदिन</span>
                  </div>

                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500 font-bold">न्यूनतम सुरक्षित सीमा (Floor):</span>
                    <span className="font-bold text-slate-900 font-mono">{deductionResult.floor}%</span>
                  </div>

                  <div className="pt-3 border-t border-slate-200 flex justify-between items-end">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400">वर्तमान लागू कमीशन प्रतिशत</span>
                      <h4 className="text-xl font-bold text-emerald-600 font-mono mt-0.5">
                        {deductionResult.current}%
                      </h4>
                    </div>
                    {deductionResult.current === deductionResult.floor && (
                      <span className="text-[10px] text-rose-700 font-bold bg-rose-50 border border-rose-200 px-2 py-0.5 rounded">
                        न्यूनतम सीमा तक पहुँच गया
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Mathematical formula display */}
              <div className="p-3 bg-slate-900 text-white rounded font-mono text-[10px] leading-relaxed flex items-start gap-2">
                <CornerDownRight className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-amber-500 font-bold mb-1">आन्तरिक गणना सूत्र [सिमुलेशन]:</p>
                  <p className="text-slate-300">{deductionResult.formulaStr}</p>
                </div>
              </div>

              {/* Disclaimer */}
              <div className="p-4 rounded bg-amber-50 border border-amber-200/50 text-xs text-amber-900 space-y-1 border-l-2 border-l-amber-500">
                <p className="font-bold">लिखित पुष्टि आवश्यक:</p>
                <p className="text-slate-700 leading-relaxed text-[11px]">
                  यह गणना केवल मूल दस्तावेज में उल्लिखित "प्रतिशत को 100% मानकर कटौती" प्रणाली की व्याख्या का एक गणितीय प्रारूप है। कम्पनी की वास्तविक कटौती नीति और इसके प्रारंभ होने की शर्तों की कम्पनी से लिखित पुष्टि आवश्यक है।
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: PLOT PRICING & COMMISSION */}
          {activeTab === "plots" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                      विशेष निवेशक स्तर चुनें (Select Special Level)
                    </label>
                    <select
                      value={selectedSpecLvl}
                      onChange={(e) => setSelectedSpecLvl(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500 font-medium"
                    >
                      {specialInvestorLvl3.map((l) => (
                        <option key={l.id} value={l.id}>
                          {l.level} (₹{l.sqftRate}/sqft | {l.commissionOrBonus})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                      प्लॉट का आकार (Plot Area in Sq.Ft.)
                    </label>
                    <input
                      type="number"
                      min="100"
                      max="10000"
                      value={plotArea}
                      onChange={(e) => setPlotArea(Math.max(0, parseInt(e.target.value) || 0))}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs font-mono text-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500"
                      placeholder="उदा: 1000"
                    />
                  </div>
                </div>

                {/* Outputs */}
                <div className="p-5 rounded bg-slate-50 border border-slate-200 space-y-4">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500 font-bold">निर्धारित प्रति वर्गफुट दर:</span>
                    <span className="font-bold text-slate-900 font-mono">₹{plotPricingResult.rate}/वर्गफुट</span>
                  </div>

                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500 font-bold">कुल खरीद दर मूल्य (Investment):</span>
                    <span className="font-bold text-slate-900 font-mono">₹{plotPricingResult.total.toLocaleString("en-IN")}</span>
                  </div>

                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500 font-bold">लागू कमीशन / बोनस प्रतिशत:</span>
                    <span className="font-bold text-amber-600 font-mono">{plotPricingResult.commPct}%</span>
                  </div>

                  <div className="pt-3 border-t border-slate-100">
                    <span className="text-[10px] uppercase font-bold text-slate-400">कमीशन / बोनस की अधिकतम राशि</span>
                    <h4 className="text-xl font-bold text-emerald-600 font-mono mt-0.5">
                      ₹{plotPricingResult.commMax.toLocaleString("en-IN")}
                    </h4>
                  </div>
                </div>
              </div>

              {/* Crucial restriction reminder */}
              <div className="p-4 rounded bg-rose-50 border border-rose-200/50 text-xs text-rose-950 space-y-1.5 border-l-2 border-l-rose-500">
                <p className="font-bold text-rose-900 flex items-center gap-1 uppercase text-[10px]">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>अत्यंत महत्वपूर्ण प्रतिबंधात्मक विलेख नियम:</span>
                </p>
                <p className="text-rose-800 leading-relaxed text-[11px]">
                  "मूल सामग्री के अनुसार कमीशन प्लॉट के विक्रय मूल्य से अधिक नहीं होगा।" इसका अर्थ है कि किसी भी परिस्थिति में सहभागियों को वितरित होने वाला कुल कमीशन / बोनस राशि, वास्तविक प्लॉट के अंतिम विक्रय मूल्य से अधिक नहीं हो सकती।
                </p>
              </div>
            </div>
          )}

          {/* ----------------- Razorpay Secure Payment Gateway Panel ----------------- */}
          <div className="mt-8 pt-6 border-t border-slate-200/80 bg-slate-50/70 p-5 rounded-xl border border-slate-200/50">
            <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-amber-500 text-slate-950 rounded-lg">
                  <CreditCard className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide flex items-center gap-1">
                    <span>रेज़रपे सुरक्षित गेटवे (Razorpay Secure Investment Gateway)</span>
                  </h4>
                  <p className="text-[10px] text-slate-500 mt-0.5">ऊपर चयनित योजना के अनुसार सीधे और सुरक्षित भुगतान अथवा बुकिंग टोकन जमा करें।</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] bg-emerald-50 text-emerald-800 font-bold px-2.5 py-1 rounded border border-emerald-150 shrink-0">
                <Lock className="w-3.5 h-3.5 text-emerald-600" />
                <span>128-BIT SSL SECURE</span>
              </div>
            </div>

            {calcPaymentSuccessData ? (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-3 animate-fadeIn">
                <div className="flex items-center gap-2.5 text-emerald-800 font-bold text-xs uppercase tracking-wide">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>भुगतान सफलतापूर्वक प्राप्त हुआ!</span>
                </div>
                <div className="text-[11px] text-slate-700 space-y-1">
                  <p><strong>प्रयोजन / बुकिंग प्रकार:</strong> {calcPaymentSuccessData.purpose}</p>
                  <p><strong>भुगतान की गई राशि:</strong> ₹{calcPaymentSuccessData.amount.toLocaleString("en-IN")}</p>
                  <p><strong>रेज़रपे पेमेंट आईडी (Txn ID):</strong> <code className="bg-emerald-100/60 text-emerald-950 px-1.5 py-0.5 rounded font-mono font-bold text-[10px]">{calcPaymentSuccessData.id}</code></p>
                </div>
                <p className="text-[10px] text-slate-500 italic mt-2 border-t border-emerald-100 pt-2">
                  * यह एक वास्तविक टेस्ट भुगतान रसीद है। इसके विवरण सुरक्षित संग्रहीत कर लिए गए हैं।
                </p>
              </div>
            ) : (
              <form onSubmit={handleCalcPayment} className="space-y-4">
                <div className="p-4 rounded-lg bg-white border border-slate-200/60 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">भुगतान प्रकार (चयनित सिमुलेशन आधारित)</span>
                    <h5 className="text-xs font-bold text-slate-850">
                      {activeTab === "roles" ? (
                        <>फ़िल्म कोर्स / भूमिका फ़ीस बुकिंग: <span className="text-amber-600">{currentRole?.role}</span></>
                      ) : activeTab === "deductions" ? (
                        <>इनवेस्टर-1 बुकिंग टोकन: <span className="text-amber-600">{currentLvl1?.level}</span></>
                      ) : (
                        <>विशेष इनवेस्टर-3 प्लॉट बुकिंग: <span className="text-amber-600">{currentSpecLvl?.level}</span></>
                      )}
                    </h5>
                  </div>
                  <div className="text-left md:text-right">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">भुगतान योग्य कुल राशि</span>
                    <div className="text-lg font-bold text-slate-900 font-mono">
                      ₹{activeTab === "roles" ? (
                        (currentRole?.fee || 5000).toLocaleString("en-IN")
                      ) : activeTab === "deductions" ? (
                        (11000).toLocaleString("en-IN")
                      ) : (
                        (51000).toLocaleString("en-IN")
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">
                      आपका पूरा नाम *
                    </label>
                    <div className="relative">
                      <User className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                      <input
                        type="text"
                        required
                        placeholder="उदा: राम सिंह"
                        value={calcPayerName}
                        onChange={(e) => setCalcPayerName(e.target.value)}
                        className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-805 focus:outline-none focus:ring-1 focus:ring-amber-500 font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">
                      मोबाइल नंबर *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                      <input
                        type="tel"
                        required
                        placeholder="उदा: 9876543210"
                        value={calcPayerPhone}
                        onChange={(e) => setCalcPayerPhone(e.target.value)}
                        className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-805 focus:outline-none focus:ring-1 focus:ring-amber-500 font-medium font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">
                      ईमेल आईडी *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                      <input
                        type="email"
                        required
                        placeholder="उदा: client@email.com"
                        value={calcPayerEmail}
                        onChange={(e) => setCalcPayerEmail(e.target.value)}
                        className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-805 focus:outline-none focus:ring-1 focus:ring-amber-500 font-medium"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    disabled={calcIsProcessingPay}
                    className="w-full sm:w-auto px-6 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition duration-200 shadow-md hover:shadow-lg disabled:opacity-50 cursor-pointer font-sans"
                  >
                    {calcIsProcessingPay ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                        <span>प्रक्रिया शुरू हो रही है...</span>
                      </>
                    ) : (
                      <>
                        <CreditCard className="w-4 h-4 text-slate-950" />
                        <span>सुरक्षित भुगतान करें (Pay Now)</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Centralized Save Simulation Plan Widget */}
          <div className="mt-8 pt-6 border-t border-slate-200/80 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-left">
              <h4 className="text-xs font-bold text-slate-850 uppercase tracking-wide flex items-center gap-1.5">
                <Save className="w-4 h-4 text-amber-500" />
                <span>इस सिमुलेशन गणना को सहेजें (Save This Plan)</span>
              </h4>
              <p className="text-[11px] text-slate-500 mt-0.5">सहेजे गए सिमुलेशन को आप अपने "मेरा डैशबोर्ड" अनुभाग में देख और प्रबंधित कर सकते हैं।</p>
            </div>
            <div className="flex w-full md:w-auto items-center gap-2">
              <input
                type="text"
                placeholder="योजना का नाम (उदा: मेरी कलाकार योजना)..."
                value={planTitleInput}
                onChange={(e) => setPlanTitleInput(e.target.value)}
                className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500 w-full md:w-60"
              />
              <button
                onClick={handleSavePlan}
                className="px-4 py-1.5 bg-slate-900 hover:bg-slate-850 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition shrink-0 cursor-pointer"
              >
                {planSavedStatus ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>सफलतापूर्वक सहेजा गया!</span>
                  </>
                ) : (
                  <>
                    <Save className="w-3.5 h-3.5 text-amber-400" />
                    <span>योजना सहेजें</span>
                  </>
                )}
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
