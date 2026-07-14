/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Users, BookOpen, Layers, Home, UserCheck, HelpCircle } from "lucide-react";

export default function PlotsExplanation() {
  const plots = [
    {
      num: "2.1",
      title: "लोगों का कंधा (Networking Plot)",
      icon: <Users className="w-6 h-6 text-indigo-600" />,
      bg: "bg-indigo-50 border-indigo-100/80",
      borderL: "border-l-4 border-l-indigo-500",
      accent: "text-indigo-800",
      description:
        "यह नेटवर्किंग और मानवीय संबंधों के आपसी सहयोग की सामूहिक अवधारणा को दर्शाता है। यह दर्शाता है कि एक सुदृढ़ बिजनेस नेटवर्क के निर्माण से व्यावसायिक लक्ष्यों को सुगमता से प्राप्त किया जा सकता है। सामूहिक प्रयास और परस्पर समर्थन ही इस तंत्र का मूल आधार है।",
      subNote: "नोट: भर्ती या सहभागिता नियमों के तहत किसी भी प्रकार का भ्रामक प्रचार या अवास्तविक आय के दावे पूरी तरह वर्जित हैं।"
    },
    {
      num: "2.2",
      title: "ऑनलाइन प्रोडक्ट (Online Product Plot)",
      icon: <BookOpen className="w-6 h-6 text-amber-600" />,
      bg: "bg-amber-50 border-amber-100/80",
      borderL: "border-l-4 border-l-amber-500",
      accent: "text-amber-800",
      description:
        "यह कम्पनी द्वारा प्रदान किए जाने वाले डिजिटल कोर्सेज और कौशल विकास से संबंधित डिजिटल 'प्लॉट' हैं। इसके अंतर्गत फिल्मों और व्यावसायिक कौशल से संबंधित शिक्षा व तकनीकी प्रशिक्षण दिया जाता है। इसके माध्यम से प्रतिभागी अपनी कलात्मक रुचि को एक व्यावहारिक करियर की ओर ले जा सकते हैं।",
      subNote: "नोट: इस ऑनलाइन प्रोडक्ट फ़ीस को किसी प्रकार का गारंटीड निवेश या जॉब सिक्यूरिटी फ़ीस न माना जाए।"
    },
    {
      num: "2.3",
      title: "कम्पनी का सिस्टम (System Level Plot)",
      icon: <Layers className="w-6 h-6 text-emerald-600" />,
      bg: "bg-emerald-50 border-emerald-100/80",
      borderL: "border-l-4 border-l-emerald-500",
      accent: "text-emerald-800",
      description:
        "कम्पनी के व्यावसायिक पदानुक्रम (Work/Commission Hierarchy) में प्रतिभागी जिस स्तर (Level) पर कार्य करता है, उसे सिस्टम के अनुसार 'प्लॉट' कहा गया है। यह स्तर उसके द्वारा पूरे किए गए लक्ष्यों, कौशल और कार्यकुशलता पर निर्भर करता है, जिससे कमीशन और मानदेय का स्तर तय होता है।",
      subNote: "नोट: विभिन्न स्तरों पर मिलने वाली कमीशन दरें एवं लाभ कम्पनी के कार्य नीतियों के अधीन परिवर्तनीय हैं।"
    },
    {
      num: "2.4",
      title: "वास्तविक प्लॉट (Real Estate Plot)",
      icon: <Home className="w-6 h-6 text-rose-600" />,
      bg: "bg-rose-50 border-rose-100/80",
      borderL: "border-l-4 border-l-rose-500",
      accent: "text-rose-800",
      description:
        "यह वास्तविक भूमि/प्रॉपर्टी का प्लॉट है, जो भौतिक रूप से उपलब्ध रियल एस्टेट संपत्ति को दर्शाता है। कम्पनी के पास जो रियल एस्टेट प्रोजेक्ट्स या भूमि संपत्तियां हैं, उनकी खरीद, बिक्री और विपणन (Marketing) इस श्रेणी के अंतर्गत आती है। यह पूर्णतः वास्तविक व्यापारिक गतिविधि है।",
      subNote: "नोट: वास्तविक प्लॉट के विधिक मालिकाना हक, स्थान, रेरा (RERA) पंजीकरण और प्रोजेक्ट विवरण की लिखित पुष्टि [कम्पनी से आवश्यक] है।"
    },
    {
      num: "2.5",
      title: "फिल्मों में रोल या भूमिका (Film Role Plot)",
      icon: <UserCheck className="w-6 h-6 text-cyan-600" />,
      bg: "bg-cyan-50 border-cyan-100/80",
      borderL: "border-l-4 border-l-cyan-500",
      accent: "text-cyan-800",
      description:
        "विज्ञ पौरुष मोशन पिक्चर्स द्वारा निर्मित की जाने वाली आगामी फिल्मों या डिजिटल शो में मिलने वाली कलात्मक भूमिका को पांचवें प्रकार का 'प्लॉट' कहा गया है। यह प्रतिभागी के प्रदर्शन, प्रशिक्षण पूरा करने, कम्पनी प्रणाली में उनके द्वारा किए गए व्यावहारिक कार्य और योग्यता पर आधारित है।",
      subNote: "विशेष सावधानी: किसी को भी फिल्मों में भूमिका मिलने की सौ प्रतिशत गारंटी (Guaranteed Role) नहीं दी जाती है। यह पूरी तरह से पात्रता और निर्देशक की कसौटी पर निर्भर है।"
    }
  ];

  return (
    <section className="bg-slate-100/60 py-16 px-6 border-b border-slate-200 print:py-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight uppercase">
            कम्पनी में बताए गए पाँच प्रकार के "प्लॉट"
          </h2>
          <p className="text-slate-500 text-xs mt-2">
            विज्ञ पौरुष मोशन पिक्चर्स की कार्य-प्रणाली को गहराई से समझने के लिए 'प्लॉट' शब्द के इन पाँच अलग-अलग अर्थों को ध्यानपूर्वक समझें।
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plots.map((plot) => (
            <div
              key={plot.num}
              id={`plot-${plot.num.replace(".", "-")}`}
              className={`p-6 ${plot.bg} ${plot.borderL} border shadow-sm rounded-xl flex flex-col justify-between hover:shadow-md transition-all duration-300 print:bg-white print:border-slate-300 print:shadow-none`}
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="font-mono text-[10px] font-bold text-slate-500 bg-white/80 border border-slate-100 px-2 py-0.5 rounded shadow-sm">
                    अनुभाग {plot.num}
                  </span>
                  <div className="p-2 rounded-lg bg-white/80 border border-slate-100/60 shadow-sm">
                    {plot.icon}
                  </div>
                </div>

                <h3 className="text-sm font-bold text-slate-900 mb-3 uppercase">
                  {plot.title}
                </h3>
                
                <p className="text-slate-600 text-xs leading-relaxed mb-4">
                  {plot.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200/50 text-[10px] text-slate-400 italic">
                {plot.subNote}
              </div>
            </div>
          ))}
          
          {/* General warning note box to keep everything compliant */}
          <div className="p-6 rounded-xl border border-slate-200 bg-white flex flex-col justify-center items-center text-center shadow-sm border-l-4 border-l-amber-500">
            <HelpCircle className="w-8 h-8 text-slate-400 mb-2" />
            <span className="text-xs font-bold text-slate-900 uppercase">व्यावसायिक स्पष्टता घोषणा</span>
            <p className="text-[11px] text-slate-500 mt-2 max-w-xs">
              उक्त सभी 'प्लॉट' शब्दावली का प्रयोग कम्पनी के आंतरिक संचालन को समझाने के लिए किया गया है। विधिक दृष्टि से प्रत्येक का स्वतंत्र अर्थ और नियम लागू होते हैं।
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
