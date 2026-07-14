/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Quote, Sparkles, BookOpen, Compass } from "lucide-react";

export default function Philosophy() {
  return (
    <section className="bg-white py-12 px-6 border-b border-slate-100 print:py-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Animated Philosophy Card */}
        <div className="relative p-8 md:p-10 rounded-lg bg-white border border-slate-200 shadow-sm mb-10 overflow-hidden">
          {/* Subtle design graphics */}
          <div className="absolute top-0 left-0 w-1.5 h-full bg-amber-500" />
          <Quote className="absolute right-6 top-6 w-24 h-24 text-slate-100 -z-0" />
          
          <div className="relative z-10">
            <h3 className="text-slate-900 font-display font-bold text-xs tracking-wider uppercase mb-3 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-amber-500" />
              <span>कम्पनी का मूल विचार एवं दर्शन</span>
            </h3>
            
            <p className="text-lg md:text-xl font-sans text-slate-700 leading-relaxed font-medium italic mb-6">
              "अपनी प्रतिभा के अनुसार शौक चुनो, शौक को कैरियर में बदलने के लिए कला की, कैरियर को व्यावसाय में बदलने के लिए तकनीकि की, व्यवसाय को व्यापार में बदलने के लिए वाणिज्य की और व्यापार को भलाई में बदलने के लिए विज्ञान की जरूरत होती है।"
            </p>
            
            <div className="flex items-center gap-2 text-xs text-slate-400 border-t border-slate-100 pt-4">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>विज्ञ पौरुष मोशन पिक्चर्स दर्शन</span>
            </div>
          </div>
        </div>

        {/* Factual Context Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <div className="p-6 bg-white rounded border border-slate-200 shadow-sm flex flex-col justify-between border-l-2 border-l-amber-500">
            <div>
              <div className="w-8 h-8 rounded bg-amber-50 flex items-center justify-center text-amber-600 mb-4">
                <BookOpen className="w-4.5 h-4.5" />
              </div>
              <h4 className="text-sm font-bold text-slate-900 mb-2 uppercase tracking-wide">
                परिचय एवं प्रशिक्षण अवधारणा
              </h4>
              <p className="text-slate-600 text-xs leading-relaxed">
                प्रस्तुत मॉडल मुख्य रूप से फिल्म निर्माण कार्य से संबंधित विभिन्न भूमिकाओं, कौशल विकास तथा तकनीकी प्रशिक्षण गतिविधियों पर आधारित है। व्यक्ति अपनी प्रतिभा के अनुकूल ऑनलाइन उत्पादों और कोर्सेज के माध्यम से प्रशिक्षण प्राप्त कर सकता है।
              </p>
            </div>
            <div className="mt-4 text-[10px] text-amber-800 bg-amber-50/50 px-2.5 py-1 rounded border border-amber-200/40">
              * यह व्यवस्था पूर्णतः स्व-प्रेरित कौशल विकास पर केंद्रित है।
            </div>
          </div>

          <div className="p-6 bg-white rounded border border-slate-200 shadow-sm flex flex-col justify-between border-l-2 border-l-amber-500">
            <div>
              <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-slate-700 mb-4">
                <Compass className="w-4.5 h-4.5" />
              </div>
              <h4 className="text-sm font-bold text-slate-900 mb-2 uppercase tracking-wide">
                प्लॉट विक्रय एवं वित्तपोषण मॉडल
              </h4>
              <p className="text-slate-600 text-xs leading-relaxed">
                यह मॉडल कम्पनी की व्यावसायिक संपत्ति (प्लॉट) के संवर्धन, विक्रय और मार्केटिंग गतिविधियों के समन्वय पर आधारित है। यह इच्छुक सहभागियों को कमीशन, विशेष निवेशक लाभ और मानदेय अर्जन की प्रक्रिया प्रदान करता है।
              </p>
            </div>
            <div className="mt-4 text-[10px] text-slate-700 bg-slate-100/60 px-2.5 py-1 rounded border border-slate-200/40">
              * सभी वित्तीय लेनदेन और विक्रय नीतियां कम्पनी नियमों के अधीन हैं।
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
