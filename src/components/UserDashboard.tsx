/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { 
  User, 
  Trash2, 
  Bookmark, 
  Send, 
  Check, 
  Sparkles, 
  Award, 
  PhoneCall, 
  Compass, 
  ClipboardCheck,
  AlertCircle,
  CreditCard,
  Lock,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";

export default function UserDashboard() {
  const { savedPlans, deletePlan, addInquiry, monthlyHonorariumLvl, payments = [], addPayment } = useApp();

  // Submission Form State
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interestType, setInterestType] = useState("general");
  const [details, setDetails] = useState("");
  const [submittedStatus, setSubmittedStatus] = useState(false);

  // Razorpay states
  const [payAmountType, setPayAmountType] = useState("film_role");
  const [customPayAmount, setCustomPayAmount] = useState<number | "">("");
  const [payerName, setPayerName] = useState("");
  const [payerPhone, setPayerPhone] = useState("");
  const [payerEmail, setPayerEmail] = useState("");
  const [paymentSuccessData, setPaymentSuccessData] = useState<{ id: string; amount: number; purpose: string } | null>(null);
  const [isProcessingPay, setIsProcessingPay] = useState(false);

  // Points Tracker State
  const [myPoints, setMyPoints] = useState<number | "">("");
  const [portfolioTier, setPortfolioTier] = useState<{
    achieved: any;
    next: any;
    remaining: number;
  } | null>(null);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !details) return;

    addInquiry({
      name,
      phone,
      interestType,
      details
    });

    setSubmittedStatus(true);
    setName("");
    setPhone("");
    setInterestType("general");
    setDetails("");

    setTimeout(() => {
      setSubmittedStatus(false);
    }, 3000);
  };

  const handleCalculatePortfolio = () => {
    if (myPoints === "" || isNaN(myPoints)) {
      setPortfolioTier(null);
      return;
    }

    let achieved: any = null;
    let next: any = null;

    for (let i = 0; i < monthlyHonorariumLvl.length; i++) {
      if (myPoints >= monthlyHonorariumLvl[i].points) {
        achieved = monthlyHonorariumLvl[i];
      } else {
        next = monthlyHonorariumLvl[i];
        break;
      }
    }

    const remaining = next ? next.points - (myPoints as number) : 0;

    setPortfolioTier({
      achieved,
      next,
      remaining
    });
  };

  const handleRazorpayPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!payerName || !payerPhone || !payerEmail) {
      alert("कृपया भुगतानकर्ता का नाम, मोबाइल नंबर और ईमेल भरें।");
      return;
    }

    let actualAmount = 5000;
    let purposeText = "फ़िल्म भूमिका हेतु बुकिंग टोकन शुल्क";

    if (payAmountType === "film_role") {
      actualAmount = 5000;
      purposeText = "फ़िल्म भूमिका हेतु बुकिंग टोकन शुल्क";
    } else if (payAmountType === "plot") {
      actualAmount = 11000;
      purposeText = "कम्पनी कोपार्टनर/प्लॉट बुकिंग टोकन";
    } else if (payAmountType === "investor") {
      actualAmount = 21000;
      purposeText = "कोपार्टनर निवेश योजना-1 टोकन";
    } else if (payAmountType === "special") {
      actualAmount = 51000;
      purposeText = "विशेष निवेश योजना-3 सुरक्षा बुकिंग";
    } else if (payAmountType === "custom") {
      const parsed = Number(customPayAmount);
      if (!customPayAmount || isNaN(parsed) || parsed <= 0) {
        alert("कृपया सही सहयोग राशि दर्ज करें।");
        return;
      }
      actualAmount = parsed;
      purposeText = "सामान्य दान / स्वेच्छा सहयोग";
    }

    setIsProcessingPay(true);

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
        setIsProcessingPay(false);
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
              payerName,
              payerPhone,
              payerEmail
            });
          }

          setPaymentSuccessData({
            id: payId,
            amount: actualAmount,
            purpose: purposeText
          });

          // Reset payment form details
          setPayerName("");
          setPayerPhone("");
          setPayerEmail("");
          setCustomPayAmount("");
          setIsProcessingPay(false);
        },
        prefill: {
          name: payerName,
          contact: payerPhone,
          email: payerEmail
        },
        theme: {
          color: "#f59e0b" // amber-500
        },
        modal: {
          ondismiss: function () {
            setIsProcessingPay(false);
          }
        }
      };

      const rzp1 = new (window as any).Razorpay(options);
      rzp1.on('payment.failed', function (response: any) {
        alert("भुगतान विफल रहा: " + response.error.description);
        setIsProcessingPay(false);
      });
      rzp1.open();
    } catch (err: any) {
      console.error(err);
      alert("भुगतान प्रक्रिया शुरू करने में त्रुटि: " + (err.message || err));
      setIsProcessingPay(false);
    }
  };

  return (
    <section id="section-user-dashboard" className="bg-slate-900 text-slate-100 py-16 px-6 border-b-4 border-amber-500 relative overflow-hidden print:hidden">
      {/* Cinematic background flare */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto">
        
        {/* Main Header badge & titles */}
        <div className="flex items-center gap-3 mb-10">
          <div className="p-2 bg-amber-500 text-slate-950 rounded-xl">
            <User className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider font-bold text-amber-500 bg-amber-500/10 px-2.5 py-0.5 rounded-full">इंटरएक्टिव यूज़र डैशबोर्ड</span>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-white tracking-tight mt-1">
              मेरा डैशबोर्ड (My User Panel)
            </h2>
            <p className="text-slate-400 text-xs mt-1">
              यहाँ आप अपनी सहेजी गई योजनाएँ देख सकते हैं, अपने अंकों के स्तर की प्रगति को ट्रैक कर सकते हैं, तथा सीधे कम्पनी को संपर्क पूछताछ भेज सकते हैं।
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* COLUMN 1: SAVED PLANS & TIER PROGRESS (7 COLS) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* 1.1 SAVED PLANS */}
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-sm">
              <div className="flex justify-between items-center mb-4 border-b border-slate-800 pb-3">
                <h3 className="text-sm font-bold uppercase text-white tracking-wider flex items-center gap-2">
                  <Bookmark className="w-4 h-4 text-amber-500" />
                  <span>सहेजी गई योजनाएँ ({savedPlans.length})</span>
                </h3>
                <span className="text-[10px] text-slate-500 italic">सिमुलेटर से जोड़ी गई गणनाएँ</span>
              </div>

              {savedPlans.length === 0 ? (
                <div className="text-center py-10 px-4 border border-dashed border-slate-800 rounded-xl">
                  <Bookmark className="w-8 h-8 text-slate-700 mx-auto mb-2" />
                  <p className="text-xs text-slate-400 font-medium">कोई भी सहेजी गई योजना नहीं मिली।</p>
                  <p className="text-[10px] text-slate-500 mt-1">ऊपर दिए गए "व्यावसायिक सिमुलेटर" में गणना करके उसे यहाँ सहेजें।</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                  {savedPlans.map((plan) => (
                    <div 
                      key={plan.id}
                      className="p-4 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl transition flex justify-between items-start gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded ${
                            plan.type === "roles" 
                              ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" 
                              : plan.type === "deductions"
                              ? "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                              : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                          }`}>
                            {plan.type === "roles" ? "फ़िल्म फ़ीस" : plan.type === "deductions" ? "कटौती" : "विशेष इनवेस्टर"}
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono">{plan.createdAt}</span>
                        </div>
                        <h4 className="text-xs font-bold text-white">{plan.title}</h4>
                        <p className="text-[11px] text-slate-300 leading-relaxed">{plan.summary}</p>
                      </div>
                      <button
                        onClick={() => deletePlan(plan.id)}
                        className="text-slate-500 hover:text-rose-400 p-1.5 rounded bg-slate-950 border border-slate-800 hover:border-rose-500/20 transition cursor-pointer"
                        title="हटाएं"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 1.2 POINTS & TIER TRACKER */}
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-sm">
              <div className="mb-4 border-b border-slate-800 pb-3">
                <h3 className="text-sm font-bold uppercase text-white tracking-wider flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-500" />
                  <span>मेरा पोर्टफोलियो और मासिक मानदेय ट्रैकर</span>
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">अपने वर्तमान संचित अंक डालकर अपने मानदेय स्तर की जांच करें।</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5">अपने वर्तमान अंक दर्ज करें:</label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        placeholder="उदा: 700"
                        value={myPoints}
                        onChange={(e) => setMyPoints(e.target.value === "" ? "" : parseInt(e.target.value))}
                        className="flex-1 px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                      <button
                        onClick={handleCalculatePortfolio}
                        className="px-4 py-1.5 bg-amber-500 text-slate-950 font-bold rounded-lg text-xs hover:bg-amber-600 transition cursor-pointer shrink-0"
                      >
                        प्रगति जांचें
                      </button>
                    </div>
                  </div>
                </div>

                {/* TRACKER OUTPUT */}
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 min-h-[100px] flex flex-col justify-center">
                  {portfolioTier ? (
                    <div className="space-y-3">
                      <div>
                        <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">प्राप्त स्तर (Achieved level)</span>
                        <div className="flex items-baseline justify-between mt-0.5">
                          <h4 className="text-xs font-bold text-amber-400">{portfolioTier.achieved ? portfolioTier.achieved.department : "पात्रता लंबित (शून्य स्तर)"}</h4>
                          <span className="font-mono text-xs font-bold text-white">₹{portfolioTier.achieved ? portfolioTier.achieved.honorarium.toLocaleString("en-IN") : "0"}/माह</span>
                        </div>
                      </div>

                      {portfolioTier.next ? (
                        <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 space-y-1">
                          <div className="flex justify-between">
                            <span>अगला स्तर: <strong className="text-slate-200">{portfolioTier.next.department}</strong></span>
                            <span className="font-mono font-bold text-emerald-400">₹{portfolioTier.next.honorarium.toLocaleString("en-IN")}/माह</span>
                          </div>
                          <p className="text-[10px] text-slate-500 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3 text-amber-500 shrink-0" />
                            <span>आपको अगले स्तर के लिए <strong className="text-amber-500 font-mono">{portfolioTier.remaining} अंक</strong> और चाहिए।</span>
                          </p>
                        </div>
                      ) : (
                        <p className="text-[10px] text-emerald-400 font-bold pt-2 border-t border-slate-800">🎉 बधाई हो! आप सर्वोच्च मानदेय स्तर पर पहुँच चुके हैं।</p>
                      )}
                    </div>
                  ) : (
                    <div className="text-center text-xs text-slate-500 py-2">
                      प्रगति विश्लेषण देखने के लिए ऊपर अंक डालकर बटन दबाएं।
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 1.3 RAZORPAY SECURE PAYMENT CENTER */}
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-sm space-y-4">
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <h3 className="text-sm font-bold uppercase text-white tracking-wider flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-amber-500 animate-pulse" />
                  <span>सुरक्षित भुगतान गेटवे (Razorpay Secure Payment)</span>
                </h3>
                <span className="text-[9px] font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-amber-400" />
                  <span>Verified API</span>
                </span>
              </div>

              {/* SUCCESS MODAL / TOAST */}
              {paymentSuccessData && (
                <div className="p-4 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 rounded-xl space-y-2 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    <span className="font-bold text-xs uppercase tracking-wider text-emerald-300">भुगतान सफलतापूर्वक प्राप्त हुआ!</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-slate-300">
                    आपका भुगतान <strong>₹{paymentSuccessData.amount.toLocaleString("en-IN")}</strong> विवरण <strong>"{paymentSuccessData.purpose}"</strong> के लिए सफलतापूर्वक दर्ज किया गया है।
                  </p>
                  <div className="text-[10px] bg-slate-950 p-2 rounded border border-slate-900 font-mono flex flex-col gap-0.5 text-slate-400">
                    <span>Payment ID: <strong className="text-white">{paymentSuccessData.id}</strong></span>
                    <span>Status: <strong className="text-emerald-400 font-bold">SUCCESS (PAID)</strong></span>
                  </div>
                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      onClick={() => setPaymentSuccessData(null)}
                      className="px-3 py-1 bg-emerald-500 text-slate-950 font-bold text-[10px] rounded hover:bg-emerald-600 transition cursor-pointer"
                    >
                      धन्यवाद (Close)
                    </button>
                  </div>
                </div>
              )}

              <form onSubmit={handleRazorpayPayment} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">भुगतान का उद्देश्य (Purpose)</label>
                    <select
                      value={payAmountType}
                      onChange={(e) => setPayAmountType(e.target.value)}
                      className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    >
                      <option value="film_role">फिल्म भूमिका बुकिंग टोकन शुल्क (₹5,000)</option>
                      <option value="plot">प्लॉट बुकिंग टोकन राशि (₹11,000)</option>
                      <option value="investor">कोपार्टनर इनवेस्टर-1 टोकन राशि (₹21,000)</option>
                      <option value="special">विशेष इनवेस्टर-3 अग्रिम बुकिंग (₹51,000)</option>
                      <option value="custom">स्वेच्छा सहयोग / कस्टम राशि (Custom Amount)</option>
                    </select>
                  </div>

                  {payAmountType === "custom" ? (
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">सहयोग राशि दर्ज करें (Amount in ₹)</label>
                      <input
                        type="number"
                        required
                        min="1"
                        placeholder="उदा: 1000"
                        value={customPayAmount}
                        onChange={(e) => setCustomPayAmount(e.target.value === "" ? "" : Number(e.target.value))}
                        className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-amber-500 font-mono font-bold text-amber-400"
                      />
                    </div>
                  ) : (
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">निश्चित राशि (Fixed Amount)</label>
                      <div className="px-3 py-1.5 bg-slate-900/60 border border-slate-800 rounded-lg text-xs font-mono font-bold text-amber-400 flex items-center justify-between h-[30px]">
                        <span>भारतीय रुपये:</span>
                        <span>
                          ₹{payAmountType === "film_role" ? "5,000" : payAmountType === "plot" ? "11,000" : payAmountType === "investor" ? "21,000" : "51,000"}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="border-t border-slate-900 pt-3 space-y-3">
                  <span className="block text-[10px] font-bold uppercase text-slate-500 tracking-wider">भुगतानकर्ता सूचना (Payer Profile):</span>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[9px] font-bold uppercase text-slate-400 mb-1">नाम (Payer Name)</label>
                      <input
                        type="text"
                        required
                        placeholder="उदा: अमित शर्मा"
                        value={payerName}
                        onChange={(e) => setPayerName(e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-md text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[9px] font-bold uppercase text-slate-400 mb-1">मोबाइल (Phone)</label>
                      <input
                        type="tel"
                        required
                        placeholder="उदा: 9876543210"
                        value={payerPhone}
                        onChange={(e) => setPayerPhone(e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-md text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[9px] font-bold uppercase text-slate-400 mb-1">ईमेल (Email Address)</label>
                      <input
                        type="email"
                        required
                        placeholder="sharma@example.com"
                        value={payerEmail}
                        onChange={(e) => setPayerEmail(e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-md text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isProcessingPay}
                  className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 disabled:from-slate-800 disabled:to-slate-800 text-slate-950 disabled:text-slate-500 font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 transition cursor-pointer shadow-lg"
                >
                  {isProcessingPay ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                      <span>प्रक्रिया जारी है...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-3.5 h-3.5" />
                      <span>सुरक्षित भुगतान करें (Pay Secured via Razorpay)</span>
                    </>
                  )}
                </button>
              </form>

              {/* PAYMENT LOGS FOR THIS DEVICE */}
              {payments.length > 0 && (
                <div className="border-t border-slate-900 pt-4 space-y-2">
                  <span className="block text-[10px] font-bold uppercase text-slate-500 tracking-wider">डिवाइस भुगतान इतिहास ({payments.length}):</span>
                  <div className="space-y-1.5 max-h-[140px] overflow-y-auto pr-1">
                    {payments.map((p: any) => (
                      <div key={p.id} className="p-2.5 bg-slate-900/40 border border-slate-850 rounded-lg flex justify-between items-center text-[10px] gap-2">
                        <div className="space-y-0.5 text-left">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-white">₹{p.amount.toLocaleString("en-IN")}</span>
                            <span className="text-slate-600">|</span>
                            <span className="text-slate-300 font-medium">{p.purpose}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-slate-500 font-mono text-[9px]">
                            <span>ID: {p.paymentId}</span>
                            <span>•</span>
                            <span>{p.createdAt}</span>
                          </div>
                        </div>
                        <span className="px-1.5 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded text-[9px] font-bold shrink-0">SUCCESS</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* COLUMN 2: CONTACT & INQUIRY FORM (5 COLS) */}
          <div className="lg:col-span-5">
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-sm h-full">
              <div className="mb-4 border-b border-slate-800 pb-3 flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-emerald-500" />
                <div>
                  <h3 className="text-sm font-bold uppercase text-white tracking-wider">
                    सीधे पूछताछ फॉर्म (Send Business Inquiry)
                  </h3>
                  <p className="text-[10px] text-slate-500 mt-0.5">यह पूछताछ एडमिन कमांड सेंटर को सीधे प्रेषित होगी।</p>
                </div>
              </div>

              <form onSubmit={handleInquirySubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">आपका नाम (Full Name)</label>
                  <input
                    type="text"
                    required
                    placeholder="अपना नाम दर्ज करें..."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">मोबाइल नंबर (Mobile Number)</label>
                  <input
                    type="tel"
                    required
                    placeholder="उदा: 9876543210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">आपकी रुचि का क्षेत्र</label>
                  <select
                    value={interestType}
                    onChange={(e) => setInterestType(e.target.value)}
                    className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  >
                    <option value="general">सामान्य परामर्श (General Guidance)</option>
                    <option value="role">फ़िल्म भूमिका एवं कोर्सेज (Film Role & Courses)</option>
                    <option value="investor">इनवेस्टर योजना 1 (Investor Scheme 1)</option>
                    <option value="special">विशेष इनवेस्टर योजना 3 (Special Investor Scheme 3)</option>
                    <option value="other">अन्य प्रस्ताव (Other Proposal)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">पूछताछ का विवरण (Details / Message)</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="कृपया अपनी संशय या प्रस्ताव का विवरण विस्तार से लिखें..."
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  {submittedStatus ? (
                    <>
                      <Check className="w-4 h-4 text-white" />
                      <span>पूछताछ प्रेषित की गई!</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>पूछताछ एडमिन को भेजें</span>
                    </>
                  )}
                </button>
              </form>

              {/* Instant reassurance box */}
              {submittedStatus && (
                <div className="mt-3 p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-lg text-[10px] leading-relaxed flex items-start gap-1.5 animate-fadeIn">
                  <ClipboardCheck className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                  <span>आपकी पूछताछ सुरक्षित रूप से पंजीकृत हो चुकी है। एडमिन पैनल के अंतर्गत इसे लाइव देखा जा सकता है! प्रबन्धन आपसे शीघ्र संपर्क करेगा।</span>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
