/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Award, ShieldAlert, Sparkles, Flame, CheckCircle2 } from "lucide-react";

export default function MonthlyHonorarium() {
  const { monthlyHonorariumLvl } = useApp();
  const [pointsInput, setPointsInput] = useState<number | "">("");

  const [calculatedReward, setCalculatedReward] = useState<{
    pointsNeeded: number;
    department: string;
    honorarium: number;
    nextLevel: { points: number; department: string; honorarium: number } | null;
  } | null>(null);

  const handleCalculate = (val: number) => {
    if (!val || isNaN(val)) {
      setCalculatedReward(null);
      return;
    }

    // Find the highest bracket achieved
    let achieved: any = null;
    let nextIdx = -1;

    for (let i = 0; i < monthlyHonorariumLvl.length; i++) {
      if (val >= monthlyHonorariumLvl[i].points) {
        achieved = monthlyHonorariumLvl[i];
        nextIdx = i + 1;
      } else {
        if (i === 0) {
          nextIdx = 0;
        }
        break;
      }
    }

    const nextLevel =
      nextIdx >= 0 && nextIdx < monthlyHonorariumLvl.length
        ? monthlyHonorariumLvl[nextIdx]
        : null;

    if (achieved) {
      setCalculatedReward({
        pointsNeeded: achieved.points,
        department: achieved.department,
        honorarium: achieved.honorarium,
        nextLevel: nextLevel
          ? {
              points: nextLevel.points,
              department: nextLevel.department,
              honorarium: nextLevel.honorarium,
            }
          : null,
      });
    } else {
      // Not even reached the first level
      setCalculatedReward({
        pointsNeeded: 0,
        department: "कोई स्तर प्राप्त नहीं (पात्रता लंबित)",
        honorarium: 0,
        nextLevel: monthlyHonorariumLvl[0]
          ? {
              points: monthlyHonorariumLvl[0].points,
              department: monthlyHonorariumLvl[0].department,
              honorarium: monthlyHonorariumLvl[0].honorarium,
            }
          : null,
      });
    }
  };

  return (
    <section className="bg-slate-50 py-16 px-6 border-b border-slate-200/80 print:py-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Heading */}
        <div className="flex items-center gap-2 mb-4">
          <span className="flex items-center justify-center w-7 h-7 rounded bg-amber-500/10 text-amber-700 font-bold font-mono text-xs">
            7
          </span>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-900 tracking-tight">
            अंक आधारित मासिक मानदेय व्यवस्था (Points-Based Honorarium System)
          </h2>
        </div>
        
        <p className="text-slate-600 text-sm max-w-3xl mb-8 leading-relaxed">
          कम्पनी द्वारा निर्धारित डिजिटल उत्पादों की सफल बिक्री अथवा गतिविधियों के संचय से प्राप्त "अंकों" के आधार पर मिलने वाली मासिक मानदेय व्यवस्था निम्नलिखित है। यह पूरी तरह अंकों की मात्रा और सम्बंधित कार्य विभाग की पात्रता पर आधारित है।
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Table (Col 1-7) */}
          <div className="lg:col-span-7 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm print:p-0 print:border-none">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2 print:hidden">
              <Award className="w-4 h-4 text-amber-500" />
              <span>मानदेय एवं विभाग वर्गीकरण तालिका</span>
            </h3>
            
            <div className="overflow-y-auto max-h-[500px] rounded-xl border border-slate-100 pr-1">
              <table className="w-full text-left border-collapse text-xs md:text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold sticky top-0">
                    <th className="py-3 px-3 md:px-4">आवश्यक अंक (Points)</th>
                    <th className="py-3 px-3 md:px-4">कार्य/विभाग (Department)</th>
                    <th className="py-3 px-3 md:px-4 text-right">मासिक मानदेय (Honorarium)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {monthlyHonorariumLvl.map((item) => (
                    <tr key={item.id} className="hover:bg-amber-50/20 transition-colors">
                      <td className="py-2.5 px-3 md:px-4 font-mono font-bold text-amber-600">
                        {item.points.toLocaleString("en-IN")} अंक
                      </td>
                      <td className="py-2.5 px-3 md:px-4 font-medium text-slate-800">
                        {item.department}
                      </td>
                      <td className="py-2.5 px-3 md:px-4 text-right font-mono font-semibold text-slate-900">
                        ₹{item.honorarium.toLocaleString("en-IN")}/माह
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive Points Analyzer (Col 8-12) */}
          <div className="lg:col-span-5 space-y-6 print:hidden">
            
            {/* Quick Interactive Tool Card */}
            <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl" />
              
              <div className="flex items-center gap-2 mb-4 text-amber-400">
                <Flame className="w-5 h-5 animate-bounce" />
                <span className="text-xs font-bold uppercase tracking-wider">क्विक अंक विश्लेषक (Interactive Analyzer)</span>
              </div>
              
              <h4 className="text-lg font-bold text-white mb-2">
                अपने अंकों से मानदेय जाँचें
              </h4>
              <p className="text-slate-400 text-xs leading-relaxed mb-4">
                नीचे अपने संचित अथवा संभावित अंक प्रविष्ट करें। हमारा कैलकुलेटर तुरंत आपकी पात्रता, विभाग और संभावित मासिक मानदेय प्रदर्शित करेगा।
              </p>

              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] text-slate-400 font-medium mb-1.5">
                    कुल संचित अंक प्रविष्ट करें (Enter Points)
                  </label>
                  <input
                    type="number"
                    value={pointsInput}
                    onChange={(e) => {
                      const val = e.target.value === "" ? "" : parseInt(e.target.value);
                      setPointsInput(val);
                      handleCalculate(val as number);
                    }}
                    placeholder="उदा: 1500"
                    className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white font-mono text-sm placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
                  />
                </div>

                {/* Display calculated results */}
                {calculatedReward !== null && (
                  <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/60 text-xs space-y-3">
                    <div className="flex justify-between items-center border-b border-slate-700/50 pb-2">
                      <span className="text-slate-400 font-medium">प्राप्त कार्य/विभाग:</span>
                      <span className="text-amber-300 font-bold text-right">{calculatedReward.department}</span>
                    </div>
                    
                    <div className="flex justify-between items-center border-b border-slate-700/50 pb-2">
                      <span className="text-slate-400 font-medium">मासिक मानदेय दर:</span>
                      <span className="text-2xl font-bold font-mono text-emerald-400">
                        ₹{calculatedReward.honorarium.toLocaleString("en-IN")}
                      </span>
                    </div>

                    {calculatedReward.nextLevel ? (
                      <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-700/30">
                        <p className="text-slate-400 text-[10px] mb-1">
                          अगले स्तर की पात्रता के लिए:
                        </p>
                        <div className="flex justify-between text-[11px] text-slate-300 font-semibold">
                          <span>
                            {calculatedReward.nextLevel.department} (
                            <strong className="text-amber-400 font-mono">
                              {calculatedReward.nextLevel.points}
                            </strong>{" "}
                            अंक)
                          </span>
                          <span className="text-emerald-400 font-mono">
                            ₹{calculatedReward.nextLevel.honorarium.toLocaleString("en-IN")}/माह
                          </span>
                        </div>
                        {pointsInput !== "" && calculatedReward.nextLevel.points - (pointsInput as number) > 0 && (
                          <p className="text-[10px] text-amber-500 font-medium mt-1.5 flex items-center gap-1">
                            <Sparkles className="w-3 h-3" />
                            <span>
                              आपको अगले स्तर के लिए केवल{" "}
                              <strong className="font-mono text-white">
                                {calculatedReward.nextLevel.points - (pointsInput as number)}
                              </strong>{" "}
                              अंक और चाहिए।
                            </span>
                          </p>
                        )}
                      </div>
                    ) : (
                      <p className="text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>बधाई हो! आपने उच्चतम उपलब्ध मानदेय स्तर प्राप्त कर लिया है।</span>
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Compliance Warning Box */}
            <div className="p-5 rounded-2xl bg-amber-500/5 border border-amber-500/10 text-xs text-amber-900 space-y-2">
              <div className="flex items-center gap-1.5 font-bold text-amber-800">
                <ShieldAlert className="w-4 h-4 text-amber-600" />
                <span>अंक आधारित मानदेय नियमावली</span>
              </div>
              <p className="text-slate-700 leading-relaxed text-[11px]">
                कृपया ध्यान दें कि यह अंक आधारित व्यवस्था पूर्णतः कम्पनी के उत्पादों की मार्केटिंग एवं लक्ष्यों के समन्वय पर आधारित एक 'मानदेय' (Honorarium) प्रणाली है। इसे किसी प्रकार की स्थायी सरकारी नौकरी, निश्चित वेतन संरचना, अथवा वैधानिक न्यूनतम मजदूरी गारंटी घोषित नहीं किया जाता है।
              </p>
              <p className="font-semibold text-amber-950 text-[11px]">
                * अंक, पात्रता, समय-सीमा, कैरी-फॉरवर्ड (Carry forward), अंक समाप्त होने की अवधि (Expiry) और मानदेय भुगतान की लिखित शर्तों की कम्पनी की आधिकारिक नीति से लिखित पुष्टि आवश्यक है।
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
