/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ArrowDown, Search, Award, CheckCircle2, Cpu, Video, Globe, Briefcase } from "lucide-react";

export default function WorkFlow() {
  const steps = [
    {
      id: 1,
      title: "प्रतिभा / रुचि की पहचान",
      desc: "सर्वप्रथम अपनी प्राकृतिक कलात्मक प्रतिभा या व्यावसायिक रुचि (जैसे निर्देशन, कहानी लेखन, अभिनय, मार्केटिंग, रियल एस्टेट संवर्धन) की पहचान करें।",
      icon: <Search className="w-5 h-5 text-indigo-600" />,
      color: "bg-indigo-50 border-indigo-200",
    },
    {
      id: 2,
      title: "ऑनलाइन प्रोडक्ट / प्रशिक्षण",
      desc: "रुचि के अनुसार सम्बन्धित ऑनलाइन कोर्सेज (उत्पाद) में प्रवेश लेकर तकनीकी कौशल व विधा का व्यवस्थित प्रशिक्षण प्राप्त करें।",
      icon: <CheckCircle2 className="w-5 h-5 text-amber-600" />,
      color: "bg-amber-50 border-amber-200",
    },
    {
      id: 3,
      title: "कम्पनी के सिस्टम में कार्य",
      desc: "कम्पनी के व्यावहारिक कार्य-वातावरण से जुड़कर अपने प्रशिक्षण को व्यावहारिक धरातल पर क्रियान्वित करना प्रारंभ करें।",
      icon: <Briefcase className="w-5 h-5 text-emerald-600" />,
      color: "bg-emerald-50 border-emerald-200",
    },
    {
      id: 4,
      title: "प्रोडक्ट अथवा प्लॉट विक्रय",
      desc: "कम्पनी के डिजिटल उत्पादों (ऑनलाइन कोर्सेज) या वास्तविक अचल संपत्ति (प्रॉपर्टी प्लॉट) के विपणन (Marketing / Sales) का कार्य करें।",
      icon: <Globe className="w-5 h-5 text-blue-600" />,
      color: "bg-blue-50 border-blue-200",
    },
    {
      id: 5,
      title: "अंक / स्तर का संचय",
      desc: "प्रत्येक सफल विक्रय अथवा व्यावसायिक गतिविधि के आधार पर अंक (Points) और कमीशन स्तरों (Levels) का निरंतर अर्जन करें।",
      icon: <Award className="w-5 h-5 text-cyan-600" />,
      color: "bg-cyan-50 border-cyan-200",
    },
    {
      id: 6,
      title: "निर्धारित कार्य की पात्रता",
      desc: "आपके अंकों और स्तरों के आधार पर कम्पनी आपको विशिष्ट विभागों (जैसे मानव संसाधन, प्रबंधन, रख-रखाव आदि) में कार्य आवंटित करती है।",
      icon: <Cpu className="w-5 h-5 text-purple-600" />,
      color: "bg-purple-50 border-purple-200",
    },
    {
      id: 7,
      title: "मानदेय व्यवस्था का लाभ",
      desc: "आवंटित कार्य और संचित स्तर के अनुसार कम्पनी के नियमों के अधीन मासिक मानदेय (Honorarium) प्रणाली का लाभ प्राप्त करें।",
      icon: <Award className="w-5 h-5 text-rose-600" />,
      color: "bg-rose-50 border-rose-200",
    },
    {
      id: 8,
      title: "संभावित भूमिका एवं फिल्म निर्माण",
      desc: "आपकी कार्यकुशलता, निष्ठा और विधा की योग्यता पर निर्भर करते हुए आगामी फिल्मों एवं अन्य सांस्कृतिक गतिविधियों में 'संभावित भूमिका' (Potential Role) का अवसर प्राप्त करें।",
      icon: <Video className="w-5 h-5 text-amber-600" />,
      color: "bg-amber-100 border-amber-300 ring-2 ring-amber-400/20",
    },
  ];

  return (
    <section className="bg-white py-16 px-6 border-b border-slate-100 print:py-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl font-display font-bold text-slate-900 tracking-tight">
            कम्पनी की सरल कार्य-योजना (Work Flow)
          </h2>
          <p className="text-slate-500 text-sm mt-2">
            विज्ञ पौरुष मोशन पिक्चर्स के साथ अपने शौक को व्यापार में और अपनी योग्यता को मानदेय में बदलने की चरणबद्ध प्रक्रिया।
          </p>
        </div>

        {/* Dynamic Vertical Timeline */}
        <div className="relative space-y-8 pl-4 sm:pl-0">
          {/* Central Line for desktops */}
          <div className="absolute left-6 sm:left-1/2 top-4 bottom-4 w-0.5 bg-slate-200 -translate-x-1/2" />

          {steps.map((step, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={step.id}
                className={`relative flex flex-col sm:flex-row items-start sm:items-center ${
                  isEven ? "sm:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Dot with Icon */}
                <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 z-10 flex items-center justify-center w-12 h-12 rounded-full bg-white border-2 border-slate-200 shadow-sm text-slate-700">
                  {step.icon}
                </div>

                {/* Content Box */}
                <div className="w-full sm:w-1/2 pl-14 sm:pl-0 sm:px-8">
                  <div className={`p-6 rounded-2xl border ${step.color} shadow-sm hover:shadow-md transition-all duration-200`}>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-mono text-xs font-bold text-slate-400 bg-white/80 px-2 py-0.5 rounded shadow-sm">
                        चरण {step.id}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-slate-600 text-xs leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>

                {/* Empty Spacer Column for layout mapping */}
                <div className="hidden sm:block w-1/2" />
              </div>
            );
          })}
        </div>

        {/* Compliance Footer for workflow */}
        <div className="mt-12 p-4 bg-slate-50 rounded-xl border border-slate-200/60 text-center text-xs text-slate-500 max-w-2xl mx-auto">
          * उक्त प्रवाह आरेख केवल कम्पनी की संवेगात्मक और परिचालन रूपरेखा को समझने के लिए है। फिल्म निर्माण गतिविधियों में 'संभावित भूमिका' पूरी तरह योग्यता, कौशल और कम्पनी के स्वविवेक निर्णय पर निर्भर है; कोई भी 'गारंटीड भूमिका' विलेख का हिस्सा नहीं है।
        </div>

      </div>
    </section>
  );
}
