/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  AlertTriangle, 
  ShieldCheck, 
  CheckSquare, 
  ChevronDown, 
  ChevronUp, 
  Maximize2, 
  Minimize2 
} from "lucide-react";
import { motion } from "motion/react";

export default function Clarifications() {
  const checkItems = [
    {
      category: "उत्पाद एवं डिजिटल सामग्री (Products & Content)",
      questions: [
        "कम्पनी का ऑनलाइन प्रोडक्ट (कोर्सेज/प्रशिक्षण) वास्तव में क्या है और इसका सटीक प्रारूप क्या है?",
        "प्रत्येक ऑनलाइन कोर्सेज का अधिकृत सिलेबस/पाठ्यक्रम और उसकी अध्ययन सामग्री क्या है?",
        "प्रत्येक प्रोडक्ट की बिक्री (Online Product Sale) पर सटीक रूप से कितने अंक (Points) मिलेंगे?"
      ]
    },
    {
      category: "अंक एवं मानदेय व्यवस्था (Points & Honorarium)",
      questions: [
        "अंकों की गणना किस फॉर्मूले अथवा गणितीय पद्धति से की जाएगी?",
        "क्या प्राप्त किए गए अंक समय के साथ समाप्त (Expire) होंगे या वे आगामी महीनों में कैरी फॉरवर्ड (Carry forward) होंगे?",
        "क्या मासिक मानदेय प्राप्त करने के लिए केवल अंकों का होना पर्याप्त है, या प्रतिभागी को कम्पनी कार्यालय में भौतिक/ऑनलाइन वास्तविक कार्य भी करना होगा?",
        "मासिक मानदेय अधिकतम कितने समय-काल (Duration) तक देय होगा, और इसके लिए क्या मासिक लक्ष्य (Targets) भी पूरे करने होंगे?"
      ]
    },
    {
      category: "कमीशन एवं कटौती नीतियां (Commissions & Deductions)",
      questions: [
        "इनवेस्टर्स तालिका-1 में वर्णित 'प्रतिदिन कटौती' किस सटीक तारीख से शुरू होगी?",
        "दैनिक कटौती का व्यावहारिक गणितीय सूत्र क्या है, और यह गणना कम्पनी पोर्टल पर कैसे प्रदर्शित होगी?",
        "विभिन्न स्तरों में उल्लेखित 'अगले X प्लॉट के विक्रय तक' का विधिक एवं व्यावहारिक व्यापारिक अर्थ क्या है? क्या ये लक्ष्य व्यक्तिगत हैं या टीम संचयी हैं?",
        "कमीशन और बोनस भुगतान की समय-सीमा (Payout Timeline) व इसकी भुगतान आवृति क्या है?",
        "कम्पनी की नीतियों के तहत 'बोनस' और 'कमीशन' के बीच विधिक व वित्तीय अंतर क्या है?"
      ]
    },
    {
      category: "रियल एस्टेट एवं विधिक स्वामित्व (Real Estate & Legal Property)",
      questions: [
        "वास्तविक प्लॉट (Property Plot) के मालिकाना हक, मालिकाना विलेख (Title Deed) और भूमि का स्वामित्व किस विधिक इकाई (Entity) के नाम पर है?",
        "प्लॉट्स की भौगोलिक स्थिति (Location), क्षेत्रफल (Area) और प्रोजेक्ट की भौतिक प्रगति का विवरण क्या है?",
        "क्या इन रियल एस्टेट प्रोजेक्ट्स पर रेरा (RERA) पंजीकरण अथवा स्थानीय विकास प्राधिकरण की स्वीकृति लागू है? यदि हाँ, तो पंजीकरण संख्या क्या है?",
        "प्लॉट की बुकिंग रद्द करने (Cancellation) और रिफंड की कम्पनी की लिखित नीति (Refund Policy) क्या है?"
      ]
    },
    {
      category: "कम्पनी विधिक पंजीकरण एवं कर अनुपालन (Company Registration & Tax Compliances)",
      questions: [
        "कम्पनी का अधिकृत निगमन प्रमाण पत्र (Certificate of Incorporation), पैन (PAN), टैन (TAN) व जीएसटी (GST) पंजीकरण का विवरण क्या है?",
        "कमीशन व मानदेय पर टीडीएस (TDS) कटौती और जीएसटी कर व्यवस्था (Tax treatment) का नियम क्या है?",
        "कम्पनी पर लागू होने वाले डायरेक्ट सेलिंग (Direct Selling Rules) अथवा नेटवर्क मार्केटिंग सम्बन्धी विधिक अनुपालन की वर्तमान स्थिति क्या है?",
        "फिल्मों में मिलने वाली भूमिकाओं/रोल के आवंटन से संबंधित कम्पनी की लिखित नीति (Written Policy) और इसके चयन मण्डल की रूपरेखा क्या है?"
      ]
    }
  ];

  // State to keep track of expanded accordion items
  const [openIndices, setOpenIndices] = useState<number[]>([0]); // Open first item by default

  const toggleIndex = (idx: number) => {
    if (openIndices.includes(idx)) {
      setOpenIndices(openIndices.filter(i => i !== idx));
    } else {
      setOpenIndices([...openIndices, idx]);
    }
  };

  const expandAll = () => {
    setOpenIndices(checkItems.map((_, i) => i));
  };

  const collapseAll = () => {
    setOpenIndices([]);
  };

  return (
    <section id="section-clarifications" className="bg-slate-50 py-16 px-6 border-b border-slate-200/80 scroll-mt-6 print:py-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Header box */}
        <div id="clarifications-header-box" className="p-6 bg-amber-500/10 border border-amber-500/20 rounded-2xl mb-8 flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="p-3 bg-amber-500/20 text-amber-700 rounded-xl shrink-0">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-display">
              9. महत्वपूर्ण स्पष्टीकरण एवं लिखित पुष्टि [पुष्टि आवश्यक]
            </h2>
            <p className="text-slate-600 text-xs mt-1 leading-relaxed">
              यह दस्तावेज कम्पनी से प्राप्त RAW CONTENT के आधार पर व्यावसायिक स्पष्टता हेतु तैयार किया गया है। विधिक और वित्तीय सुरक्षा सुनिश्चित करने के लिए, कम्पनी के साथ किसी भी व्यावसायिक समझौते, भुगतान या सहयोग से पूर्व निम्नलिखित तथ्यों की कम्पनी से <strong>लिखित अधिकृत पुष्टि</strong> प्राप्त करना आवश्यक है:
            </p>
          </div>
        </div>

        {/* Toggle All controls */}
        <div id="accordion-controls" className="flex justify-end gap-2 mb-4 print:hidden">
          <button
            id="faq-expand-all-btn"
            onClick={expandAll}
            className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 hover:border-slate-300 rounded bg-white text-slate-600 hover:text-slate-900 text-[10px] md:text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5 text-slate-500" />
            <span>सभी खोलें (Expand All)</span>
          </button>
          <button
            id="faq-collapse-all-btn"
            onClick={collapseAll}
            className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 hover:border-slate-300 rounded bg-white text-slate-600 hover:text-slate-900 text-[10px] md:text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <Minimize2 className="w-3.5 h-3.5 text-slate-500" />
            <span>सभी बंद करें (Collapse All)</span>
          </button>
        </div>

        {/* Detailed Lists grouped by category */}
        <div className="space-y-4">
          {checkItems.map((group, groupIdx) => {
            const isOpen = openIndices.includes(groupIdx);
            return (
              <div 
                key={groupIdx} 
                id={`faq-card-${groupIdx}`}
                className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
              >
                {/* Accordion Header Button */}
                <button
                  id={`faq-trigger-${groupIdx}`}
                  onClick={() => toggleIndex(groupIdx)}
                  className="w-full text-left p-5 md:p-6 flex items-center justify-between gap-4 hover:bg-slate-50/50 transition-colors cursor-pointer focus:outline-none focus:ring-1 focus:ring-amber-500/50"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <CheckSquare className="w-4.5 h-4.5 text-amber-500 shrink-0" />
                    <span className="text-sm md:text-base font-bold text-slate-900 tracking-tight">
                      {group.category}
                    </span>
                  </div>
                  <div className="shrink-0 text-slate-400 p-1.5 bg-slate-50 rounded border border-slate-100 print:hidden">
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-slate-600" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-600" />
                    )}
                  </div>
                </button>

                {/* Collapsible Content */}
                <motion.div
                  initial={false}
                  animate={{ 
                    height: isOpen ? "auto" : 0,
                    opacity: isOpen ? 1 : 0
                  }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                  className="overflow-hidden accordion-content print:!h-auto print:!opacity-100 print:!overflow-visible"
                >
                  <div className="px-5 pb-5 md:px-6 md:pb-6 border-t border-slate-100 pt-4 bg-slate-50/20">
                    <ul className="space-y-3.5">
                      {group.questions.map((question, qIdx) => (
                        <li 
                          key={qIdx} 
                          id={`faq-${groupIdx}-q-${qIdx}`}
                          className="flex items-start gap-3 text-xs md:text-[13px] text-slate-600 leading-relaxed hover:text-slate-900 transition-colors"
                        >
                          <span className="flex items-center justify-center w-5 h-5 rounded-full bg-slate-100 text-[10px] text-slate-500 font-bold shrink-0 mt-0.5 font-mono">
                            {qIdx + 1}
                          </span>
                          <span>
                            {question}{" "}
                            <strong className="text-amber-600 font-medium">[पुष्टि आवश्यक]</strong>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Ethical Safe Harbours */}
        <div id="clarifications-safe-harbour" className="mt-8 p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-xl text-[11px] text-slate-600 leading-relaxed flex gap-2.5">
          <ShieldCheck className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-emerald-950">सुरक्षित अनुपालन प्रतिबद्धता:</span> विज्ञ पौरुष मोशन पिक्चर्स सभी सहभागियों के अधिकारों, विधिक मानदंडों और पारदर्शी नीतियों के प्रति कटिबद्ध है। किसी भी असुविधा से बचने के लिए कम्पनी केवल लिखित दस्तावेजों और विधिक रूप से पंजीकृत समझौतों को ही अंतिम मानती है। मौखिक आश्वासनों पर विश्वास न करें।
          </div>
        </div>

      </div>
    </section>
  );
}
