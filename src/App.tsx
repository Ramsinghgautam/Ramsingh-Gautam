/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import Header from "./components/Header";
import Philosophy from "./components/Philosophy";
import PlotsExplanation from "./components/PlotsExplanation";
import TablesViewer from "./components/TablesViewer";
import MonthlyHonorarium from "./components/MonthlyHonorarium";
import InteractiveCalculator from "./components/InteractiveCalculator";
import WorkFlow from "./components/WorkFlow";
import Clarifications from "./components/Clarifications";
import Footer from "./components/Footer";
import UserDashboard from "./components/UserDashboard";
import AdminPanel from "./components/AdminPanel";
import { useApp } from "./context/AppContext";
import { 
  FileText, 
  HelpCircle, 
  Layers, 
  Award, 
  Briefcase, 
  Compass, 
  ListOrdered,
  ChevronUp
} from "lucide-react";

export default function App() {
  const { viewMode } = useApp();
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Check scroll position to show "scroll to top" button
  React.useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navItems = [
    ...(viewMode === "admin" ? [{ label: "🛠️ एडमिन सेंटर", target: "section-admin-panel" }] : []),
    { label: "👤 मेरा डैशबोर्ड", target: "section-user-dashboard" },
    { label: "अवधारणा", target: "section-philosophy" },
    { label: "पाँच प्लॉट", target: "plot-2-1" },
    { label: "फिल्म फ़ीस", target: "section-film-fees" },
    { label: "इनवेस्टर-1", target: "section-investor-1" },
    { label: "विशेष इनवेस्टर-3", target: "section-special-investor" },
    { label: "मासिक मानदेय", target: "section-honorarium" },
    { label: "कार्य-योजना", target: "section-workflow" },
    { label: "स्पष्टीकरण सूची", target: "section-clarifications" },
  ];

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div id="app-container" className="min-h-screen bg-slate-50 flex flex-col font-sans antialiased text-slate-800">
      
      {/* 1. Header (Cinematic Dark Banner & Direct Contacts) */}
      <Header />

      {/* Sticky Quick-Navigation Strip (Desktop only, hidden on print) */}
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200/80 shadow-sm py-2.5 px-4 hidden md:block print:hidden">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5 text-slate-900 font-bold font-display uppercase tracking-wide">
            <ListOrdered className="w-3.5 h-3.5 text-amber-500" />
            <span>त्वरित अनुभाग मार्गदर्शिका:</span>
          </div>
          <div className="flex items-center gap-1">
            {navItems.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleScrollTo(item.target)}
                className="px-2.5 py-1 text-slate-600 hover:text-slate-950 hover:bg-slate-100 rounded-md font-medium transition cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Container */}
      <main className="flex-1 w-full">
        
        {/* Admin Command Center */}
        <AdminPanel />

        {/* Section 1: स्वागत एवं कम्पनी की मूल अवधारणा (Philosophy & Introduction) */}
        <div id="section-philosophy" className="scroll-mt-16">
          <Philosophy />
        </div>

        {/* Section 2: कम्पनी के पाँच प्रकार के "प्लॉट" */}
        <PlotsExplanation />

        {/* Section 3, 4, 5, 6: Financial plans and tables */}
        <TablesViewer />

        {/* Interactive Calculator Section */}
        <InteractiveCalculator />

        {/* User Dashboard Panel */}
        <UserDashboard />

        {/* Section 7: अंक आधारित मासिक मानदेय व्यवस्था */}
        <div id="section-honorarium" className="scroll-mt-16">
          <MonthlyHonorarium />
        </div>

        {/* Section 8: कम्पनी की सरल कार्य-योजना (Work Flow timeline) */}
        <div id="section-workflow" className="scroll-mt-16">
          <WorkFlow />
        </div>

        {/* Section 9: महत्वपूर्ण स्पष्टीकरण (Compliance questions check-list) */}
        <Clarifications />

      </main>

      {/* Section 10: समापन संदेश & Footer Contact Info */}
      <Footer />

      {/* Scroll to Top button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          id="scroll-to-top"
          className="fixed bottom-6 right-6 p-3 rounded-full bg-slate-950 text-white border border-amber-500/30 hover:bg-amber-500 hover:text-slate-950 transition-all duration-200 shadow-xl z-50 cursor-pointer print:hidden"
          title="ऊपर जाएँ"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

    </div>
  );
}
