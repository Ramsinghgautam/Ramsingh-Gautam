/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Search, AlertCircle, Info, DollarSign, Award, Users, TrendingUp, Grid, List } from "lucide-react";
import FilmRolesExplanation from "./FilmRolesExplanation";

export default function TablesViewer() {
  const { filmRoles, investorLvl1, teamSalesLvl2, specialInvestorLvl3 } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [filmViewMode, setFilmViewMode] = useState<"cards" | "table">("cards");

  // Filtering helper
  const matchesSearch = (text: string) =>
    text.toLowerCase().includes(searchQuery.toLowerCase());


  return (
    <section className="bg-white py-16 px-6 border-b border-slate-100 print:py-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Title with Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl font-display font-bold text-slate-900 tracking-tight">
              व्यावसायिक योजनाएँ एवं वित्तीय तालिकाएँ
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              विज्ञ पौरुष मोशन पिक्चर्स के विभिन्न व्यावसायिक स्तरों, शुल्कों, कमीशन दरों और मानदेय की विस्तृत सूची।
            </p>
          </div>
          
          {/* Real-time search filter */}
          <div className="relative w-full md:w-80 print:hidden">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="स्तर या भूमिका खोजें (उदा: कोपार्टनर)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 font-semibold"
              >
                साफ़ करें
              </button>
            )}
          </div>
        </div>

        {/* ----------------- 3. फ़िल्म कार्य एवं ऑनलाइन प्रोडक्ट फ़ीस ----------------- */}
        <div id="section-film-fees" className="mb-14 scroll-mt-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <span className="flex items-center justify-center w-7 h-7 rounded bg-amber-500 text-slate-950 font-bold font-mono text-xs">
                3
              </span>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                फिल्म कार्य एवं ऑनलाइन प्रोडक्ट फीस (Film Work & Online Product Fees)
              </h3>
            </div>

            {/* View Mode Switcher */}
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-lg self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setFilmViewMode("cards")}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-bold transition-all cursor-pointer ${
                  filmViewMode === "cards"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                <Grid className="w-3.5 h-3.5 text-blue-500" />
                <span>पृथक अनुभाग दृश्य (Cards)</span>
              </button>
              <button
                type="button"
                onClick={() => setFilmViewMode("table")}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-bold transition-all cursor-pointer ${
                  filmViewMode === "table"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                <List className="w-3.5 h-3.5 text-amber-500" />
                <span>सारणी दृश्य (Table View)</span>
              </button>
            </div>
          </div>
          
          <p className="text-slate-600 text-xs mb-6 leading-relaxed">
            प्रत्येक प्रतिभागी अपनी रुचि के अनुसार निर्धारित फ़ीस का भुगतान करके ऑनलाइन प्रोडक्ट/प्रशिक्षण ले सकता है। यह शुल्क विशिष्ट कलात्मक भूमिकाओं और विधाओं से संबंधित है। नीचे प्रत्येक उत्पाद का अपना पृथक अनुभाग है जिसमें आप थंबनेल बदल सकते हैं एवं प्रमाणपत्र रसीद डाउनलोड कर सकते हैं।
          </p>

          {filmViewMode === "cards" ? (
            <FilmRolesExplanation />
          ) : (
            <div className="overflow-x-auto rounded border border-slate-200 shadow-sm">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 text-slate-800 font-bold">
                    <th className="py-2.5 px-3 border-r border-slate-200">कार्य/भूमिका (Role / Designation)</th>
                    <th className="py-2.5 px-3 text-right border-r border-slate-200">ऑनलाइन प्रोडक्ट फीस (Online Product Fee)</th>
                    <th className="py-2.5 px-3 text-center">पॉइंट्स स्कोप [पुष्टि आवश्यक]</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filmRoles.filter(f => matchesSearch(f.role)).map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-2 px-3 font-semibold text-slate-900 border-r border-slate-200">{item.role}</td>
                      <td className="py-2 px-3 text-right font-mono text-slate-800 font-bold border-r border-slate-200">
                        ₹{item.fee.toLocaleString("en-IN")}
                      </td>
                      <td className="py-2 px-3 text-center text-slate-500">
                        अंक प्रणाली लागू (संबंधित कोर्सेज पर आधारित)
                      </td>
                    </tr>
                  ))}
                  {filmRoles.filter(f => matchesSearch(f.role)).length === 0 && (
                    <tr>
                      <td colSpan={3} className="py-6 text-center text-slate-400">
                        कोई परिणाम नहीं मिला।
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          <div className="mt-4 p-4 rounded bg-amber-50 border border-amber-200/50 text-xs text-amber-900 flex items-start gap-2.5 border-l-2 border-l-amber-500">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold">ऑनलाइन प्रोडक्ट अंक प्रणाली (Points System) स्पष्टीकरण:</p>
              <ul className="list-disc list-inside space-y-1 text-slate-700">
                <li>प्रत्येक ऑनलाइन प्रोडक्ट के सफल विक्रय पर अंक (Points) दिए जाने की व्यवस्था है।</li>
                <li>जिस प्रकार या श्रेणी का ऑनलाइन प्रोडक्ट बेचा जाएगा, उसके आधार पर अंक दिए जाते हैं।</li>
                <li>अंकों के संचय के आधार पर निर्धारित कार्य स्तर हेतु मासिक मानदेय की पात्रता बनती है।</li>
                <li className="font-bold text-amber-950">
                  ऑनलाइन प्रोडक्ट की श्रेणी के अनुसार मिलने वाले अंकों की विस्तृत गणना की कम्पनी से पुष्टि आवश्यक है।
                </li>
              </ul>
            </div>
          </div>
        </div>


        {/* ----------------- 4. इनवेस्टर तालिका-1 ----------------- */}
        <div id="section-investor-1" className="mb-14 scroll-mt-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="flex items-center justify-center w-7 h-7 rounded bg-amber-500 text-slate-950 font-bold font-mono text-xs">
              4
            </span>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
              इनवेस्टर्स तालिका–1 (Investors Scheme - 1)
            </h3>
          </div>
          
          <p className="text-slate-600 text-xs mb-4 leading-relaxed">
            यह तालिका व्यक्तिगत प्लॉट विक्रय सीमा के आधार पर तय किए गए प्रारंभिक कमीशन/बोनस दरों, दैनिक कटौती व्यवस्था और न्यूनतम प्रतिशत सीमा को प्रदर्शित करती है।
          </p>

          <div className="overflow-x-auto rounded border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-200 text-slate-800 font-bold">
                  <th className="py-2.5 px-3 border-r border-slate-200">स्तर (Level)</th>
                  <th className="py-2.5 px-3 border-r border-slate-200">लागू प्लॉट विक्रय सीमा</th>
                  <th className="py-2.5 px-3 border-r border-slate-200">प्रारंभिक कमीशन / बोनस</th>
                  <th className="py-2.5 px-3 border-r border-slate-200">प्रतिदिन कटौती सूत्र (Deduction Rate)</th>
                  <th className="py-2.5 px-3 text-right">न्यूनतम सीमा (Floor Limit)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {investorLvl1.filter(f => matchesSearch(f.level)).map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-2 px-3 font-bold text-slate-900 border-r border-slate-200">{item.level}</td>
                    <td className="py-2 px-3 text-slate-600 font-medium border-r border-slate-200">{item.plotLimit}</td>
                    <td className="py-2 px-3 border-r border-slate-200">
                      <span className="inline-flex items-center px-2 py-0.5 rounded bg-slate-100 text-slate-800 text-xs font-bold">
                        {item.initialCommission}
                      </span>
                    </td>
                    <td className="py-2 px-3 font-mono text-slate-600 bg-slate-50/40 border-r border-slate-200">
                      {item.dailyDeduction}
                    </td>
                    <td className="py-2 px-3 text-right font-bold text-rose-700 font-mono">
                      {item.minThreshold}
                    </td>
                  </tr>
                ))}
                {investorLvl1.filter(f => matchesSearch(f.level)).length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-slate-400">
                      कोई परिणाम नहीं मिला।
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-4 p-4 rounded bg-amber-50 border border-amber-200/50 text-xs text-amber-900 flex items-start gap-2.5 border-l-2 border-l-amber-500">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold">कटौती व्यवस्था (Deduction System) एवं स्पष्टीकरण:</p>
              <p className="text-slate-700 leading-relaxed">
                यहाँ मूल प्रतिशत को 100% मानकर प्रतिदिन कटौती की जाती है। उदाहरण के लिए, यदि प्रारंभिक कमीशन 30% है और कटौती 2.4% प्रतिदिन है, तो यह 2.4% कुल 100% के भाग के रूप में घटता है (यानी प्रत्येक दिन मूल दर का एक हिस्सा कटेगा), जो न्यूनतम सीमा (जैसे 7%) से नीचे नहीं जा सकता।
              </p>
              <p className="font-bold text-amber-950 mt-1">
                विशेष टिप्पणी: कटौती की गणना-पद्धति, कटौती प्रारंभ होने की सटीक तिथि एवं इसके व्यावहारिक गणितीय सूत्र की कम्पनी से लिखित पुष्टि आवश्यक है।
              </p>
            </div>
          </div>
        </div>


        {/* ----------------- 5. टीम विक्रय तालिका-2 ----------------- */}
        <div id="section-team-sales" className="mb-14 scroll-mt-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="flex items-center justify-center w-7 h-7 rounded bg-amber-500 text-slate-950 font-bold font-mono text-xs">
              5
            </span>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
              टीम विक्रय तालिका–2 (Team Sales Model - 2)
            </h3>
          </div>
          
          <p className="text-slate-600 text-xs mb-4 leading-relaxed">
            यह तालिका टीम द्वारा किए गए सामूहिक प्लॉट विक्रय पर मिलने वाले निश्चित कमीशन अथवा बोनस दरों को दर्शाती है। कृपया ध्यान दें कि कमीशन और बोनस दरों के लिए प्रयुक्त नियमों को आपस में बदला नहीं जा सकता।
          </p>

          <div className="overflow-x-auto rounded border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-200 text-slate-800 font-bold">
                  <th className="py-2.5 px-3 border-r border-slate-200">स्तर (Level)</th>
                  <th className="py-2.5 px-3 border-r border-slate-200">प्लॉट विक्रय सीमा (Cumulative Team Limit)</th>
                  <th className="py-2.5 px-3 text-right">कमीशन / बोनस (Commission or Bonus)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {teamSalesLvl2.filter(f => matchesSearch(f.level)).map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-2 px-3 font-bold text-slate-900 border-r border-slate-200">{item.level}</td>
                    <td className="py-2 px-3 text-slate-600 font-medium border-r border-slate-200">{item.plotLimit}</td>
                    <td className="py-2 px-3 text-right">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold ${
                        item.commissionOrBonus.includes("बोनस")
                          ? "bg-amber-100 text-amber-900 border border-amber-200"
                          : "bg-emerald-50 text-emerald-900 border border-emerald-200"
                      }`}>
                        {item.commissionOrBonus}
                      </span>
                    </td>
                  </tr>
                ))}
                {teamSalesLvl2.filter(f => matchesSearch(f.level)).length === 0 && (
                  <tr>
                    <td colSpan={3} className="py-6 text-center text-slate-400">
                      कोई परिणाम नहीं मिला।
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-4 p-4 rounded bg-slate-100 border border-slate-200 text-xs text-slate-600 border-l-2 border-l-slate-400">
            <div className="flex gap-2">
              <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
              <p>
                <strong>टीम विक्रय नियम:</strong> यह योजना पूर्णतः समूह सहयोग पर आधारित है। सामूहिक रूप से निर्धारित सीमा तक पहुंचने पर सम्बंधित स्तर का निश्चित कमीशन अथवा बोनस नियमानुसार देय होगा।
              </p>
            </div>
          </div>
        </div>


        {/* ----------------- 6. विशेष इनवेस्टर तालिका-3 ----------------- */}
        <div id="section-special-investor" className="mb-14 scroll-mt-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="flex items-center justify-center w-7 h-7 rounded bg-amber-500 text-slate-950 font-bold font-mono text-xs">
              6
            </span>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
              विशेष इनवेस्टर तालिका–3 (Special Investors Scheme - 3)
            </h3>
          </div>
          
          <p className="text-slate-600 text-xs mb-4 leading-relaxed">
            यह विशेष निवेशकों के लिए तैयार की गई तालिका है, जिसमें प्लॉट की खरीद दर (प्रति वर्गफुट) के अनुसार विशिष्ट स्तर, आगामी बिक्री सीमा और मिलने वाले कमीशन या बोनस की जानकारी दी गई है।
          </p>

          <div className="overflow-x-auto rounded border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-800 text-white font-bold">
                  <th className="py-2.5 px-3 border-r border-slate-700">स्तर (Level)</th>
                  <th className="py-2.5 px-3 border-r border-slate-700">खरीद दर प्रति वर्गफुट (Purchase Rate / Sq.Ft.)</th>
                  <th className="py-2.5 px-3 border-r border-slate-700">लागू प्लॉट विक्रय सीमा</th>
                  <th className="py-2.5 px-3 text-right">कमीशन / बोनस (Commission or Bonus)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {specialInvestorLvl3.filter(f => matchesSearch(f.level)).map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-2 px-3 font-bold text-slate-900 border-r border-slate-200">{item.level}</td>
                    <td className="py-2 px-3 font-mono text-slate-800 font-bold border-r border-slate-200">
                      ₹{item.sqftRate.toLocaleString("en-IN")} / वर्गफुट
                    </td>
                    <td className="py-2 px-3 text-slate-600 font-medium border-r border-slate-200">{item.plotLimit}</td>
                    <td className="py-2 px-3 text-right">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold ${
                        item.commissionOrBonus.includes("बोनस")
                          ? "bg-amber-100 text-amber-900"
                          : "bg-blue-50 text-blue-900 border border-blue-200"
                      }`}>
                        {item.commissionOrBonus}
                      </span>
                    </td>
                  </tr>
                ))}
                {specialInvestorLvl3.filter(f => matchesSearch(f.level)).length === 0 && (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-slate-400">
                      कोई परिणाम नहीं मिला।
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-4 p-4 rounded bg-rose-50 border border-rose-200/60 text-xs text-rose-950 flex items-start gap-2.5 border-l-2 border-l-rose-500">
            <AlertCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold uppercase text-xs tracking-wider text-rose-900">
                अत्यंत महत्वपूर्ण विधिक सूचना एवं शर्त:
              </p>
              <p className="font-bold text-[12px] leading-relaxed">
                "मूल सामग्री के अनुसार कमीशन प्लॉट के विक्रय मूल्य से अधिक नहीं होगा।"
              </p>
              <p className="text-rose-800 text-[11px] leading-relaxed">
                इस वाक्य के तात्पर्य को अपनी ओर से विस्तारित न करें। किसी भी विशेष निवेश से पूर्व समस्त शर्तों, विलेखों और प्रतिभूतियों की लिखित संविदा अवश्य सुनिश्चित करें।
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
