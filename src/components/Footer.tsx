/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { User, Phone, MapPin, Mail, Calendar, Heart, Shield } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 py-16 px-6 relative overflow-hidden border-t-4 border-amber-500 print:bg-white print:text-black print:py-8 print:px-0 print:border-t-2 print:border-slate-300">
      {/* Dynamic background element */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 -z-10" />
      
      <div className="max-w-4xl mx-auto text-center space-y-10">
        
        {/* Main Closing message card */}
        <div className="p-8 rounded bg-slate-950 text-center max-w-3xl mx-auto space-y-4 shadow-sm border border-slate-800 print:bg-none print:border-none print:shadow-none">
          <h3 className="text-lg font-bold text-amber-500 font-display uppercase tracking-wider">
            10. समापन संदेश (Closing Message)
          </h3>
          
          <p className="text-slate-200 text-sm leading-relaxed font-light">
            "आपने कम्पनी के उद्देश्यों को देखने और समझने के लिए अपना समय दिया, इसके लिए धन्यवाद। यदि आपको इस अवधारणा में अपने जीवन और कार्य के लिए कोई नई संभावना दिखाई देती है, तो विस्तृत जानकारी एवं व्यक्तिगत परामर्श के लिए संपर्क किया जा सकता है।"
          </p>

          <div className="pt-4 border-t border-slate-800 max-w-md mx-auto space-y-1 text-slate-400 text-xs font-sans">
            <p className="text-amber-500 font-bold">भगवान आपका भला करे।</p>
            <p className="text-slate-300">आपका दिन शुभ हो।</p>
          </div>
        </div>

        {/* Contact info grid */}
        <div className="max-w-xl mx-auto bg-slate-950 border border-slate-800 p-6 rounded text-left space-y-4 shadow-sm print:border-slate-300 print:text-black">
          <h4 className="text-xs uppercase tracking-wider text-amber-500 font-bold border-b border-slate-800 pb-2 flex items-center gap-2">
            <User className="w-4 h-4" />
            <span>व्यक्तिगत परामर्श एवं संपर्क सूत्र</span>
          </h4>

          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3">
              <span className="text-slate-400 font-medium w-24 shrink-0">परामर्शदाता:</span>
              <span className="font-bold text-white print:text-black">Prabhat Gautam (प्रभात गौतम)</span>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-slate-400 font-medium w-24 shrink-0">मोबाइल नंबर:</span>
              <div className="flex flex-col sm:flex-row gap-2">
                <a
                  href="tel:7275300974"
                  className="font-mono text-amber-400 hover:underline font-semibold"
                >
                  7275300974
                </a>
                <span className="hidden sm:inline text-slate-600">/</span>
                <a
                  href="tel:6394918657"
                  className="font-mono text-amber-400 hover:underline font-semibold"
                >
                  6394918657
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-slate-400 font-medium w-24 shrink-0">पत्राचार पता:</span>
              <span className="text-slate-300 text-xs leading-relaxed print:text-slate-800">
                4/199 EWS, AVC, New Jhunsi, Prayagraj, Uttar Pradesh
              </span>
            </div>
          </div>

          {/* Interactive WhatsApp quick message button */}
          <div className="pt-4 flex flex-col sm:flex-row gap-3 print:hidden">
            <a
              href="https://wa.me/917275300974?text=नमस्ते%20प्रभात%20जी,%20मैंने%20विज्ञ%20पौरुष%20मोशन%20पिक्चर्स%20का%20परिचय%20और%20कार्य-योजना%20दस्तावेज%20देखा।%20मुझे%20इसके%20बारे%20में%20विस्तृत%20जानकारी%20चाहिए।"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold transition"
            >
              <Phone className="w-4 h-4" />
              <span>सीधे व्हाट्सएप (WhatsApp) पर जुड़ें</span>
            </a>
            <a
              href="tel:7275300974"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white rounded-lg text-xs font-semibold transition"
            >
              <span>कॉल करें</span>
            </a>
          </div>
        </div>

        {/* Corporate Legal Footer */}
        <div className="pt-8 border-t border-slate-800/60 text-[10px] text-slate-500 max-w-2xl mx-auto space-y-2 print:border-slate-300">
          <p className="flex items-center justify-center gap-1">
            <Shield className="w-3.5 h-3.5 text-slate-600" />
            <span>विज्ञ पौरुष मोशन पिक्चर्स © {currentYear}. सर्वाधिकार सुरक्षित।</span>
          </p>
          <p className="leading-relaxed">
            यह एक विशुद्ध परिचयात्मक तथा कार्य-योजना प्रस्ताव दस्तावेज है। इसमें प्रस्तुत समस्त व्यावसायिक सिमुलेशन, अंक प्रणालियाँ एवं योजनाएँ कम्पनी की आंतरिक संचालन नीतियों के अधीन हैं। कोई भी विलेख या निवेश करने से पूर्व कम्पनी के अधिकृत विधिक समझौतों को पढ़ें।
          </p>
        </div>

      </div>
    </footer>
  );
}
