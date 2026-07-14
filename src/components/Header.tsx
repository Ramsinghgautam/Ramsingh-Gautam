/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { 
  Film, 
  Phone, 
  MapPin, 
  Printer, 
  Share2, 
  Sparkles, 
  Download, 
  Loader2, 
  User, 
  Settings, 
  Megaphone 
} from "lucide-react";

export default function Header() {
  const { viewMode, setViewMode, broadcastMessage } = useApp();
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    setIsGeneratingPdf(true);
    // Add is-printing class to body to enforce print styling
    document.body.classList.add("is-printing");

    try {
      // Dynamically import html2pdf.js for client-side execution
      const html2pdf = (await import("html2pdf.js")).default;
      
      const element = document.getElementById("root") || document.body;
      
      const opt = {
        margin:       [10, 12, 10, 12] as [number, number, number, number], // Margin in mm (top, left, bottom, right)
        filename:     "Vigya_Paurush_Motion_Pictures_Plan.pdf",
        image:        { type: "jpeg" as const, quality: 0.98 },
        html2canvas:  { 
          scale: 2, 
          useCORS: true,
          logging: false,
          scrollY: 0
        },
        jsPDF:        { unit: "mm" as const, format: "a4" as const, orientation: "portrait" as const },
        pagebreak:    { mode: ["avoid-all", "css"] as ("avoid-all" | "css")[] }
      };

      // Generate the PDF and save to disk
      await html2pdf().set(opt as any).from(element).save();
    } catch (error) {
      console.error("PDF generation failed:", error);
    } finally {
      // Remove is-printing class to restore normal UI view
      document.body.classList.remove("is-printing");
      setIsGeneratingPdf(false);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "विज्ञ पौरुष मोशन पिक्चर्स - परिचय एवं कार्य-योजना",
        text: "विज्ञ पौरुष मोशन पिक्चर्स का आधिकारिक व्यावसायिक परिचय और कार्य-योजना",
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("लिंक क्लिपबोर्ड पर कॉपी कर लिया गया है!");
    }
  };

  return (
    <>
      {broadcastMessage && (
        <div className="bg-gradient-to-r from-rose-600 to-rose-700 text-white text-xs font-bold py-2.5 px-4 text-center flex items-center justify-center gap-2 print:hidden relative overflow-hidden shadow">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent pointer-events-none" />
          <Megaphone className="w-3.5 h-3.5 text-amber-300 shrink-0 animate-bounce" />
          <span className="inline-block animate-pulse">
            📢 <strong className="text-amber-200">महत्वपूर्ण घोषणा (Announcement):</strong> {broadcastMessage}
          </span>
        </div>
      )}

      <header className="relative overflow-hidden bg-slate-900 text-white py-10 px-6 border-b-4 border-amber-500 shadow-xl print:bg-white print:text-black print:py-6 print:px-0">
      {/* Decorative cinematic background elements */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 -z-10" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          {/* Logo badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded-full text-amber-400 text-xs font-medium tracking-wide mb-4 animate-pulse print:border-slate-300 print:text-black">
            <Film className="w-3.5 h-3.5" />
            <span>आधिकारिक व्यावसायिक परिचय एवं कार्य-योजना</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 mb-2 print:text-black print:bg-none">
            विज्ञ पौरुष मोशन पिक्चर्स
          </h1>
          <p className="text-slate-400 text-sm md:text-base font-light max-w-2xl print:text-slate-600">
            कला, तकनीक, वाणिज्य और विज्ञान का एक अनूठा संगम। प्रतिभा को व्यापार में और व्यापार को लोक-कल्याण में बदलने का एक सुव्यवस्थित व्यावसायिक मॉडल।
          </p>
        </div>

        {/* Action and Contact panel */}
        <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3 w-full md:w-auto mt-4 md:mt-0 print:hidden items-stretch sm:items-center md:items-stretch lg:items-center">
          
          {/* View Mode Toggle Switch */}
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 shrink-0">
            <button
              id="toggle-user-mode-btn"
              onClick={() => setViewMode("user")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition flex items-center gap-1 cursor-pointer ${
                viewMode === "user" 
                  ? "bg-amber-500 text-slate-950" 
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>User Panel</span>
            </button>
            <button
              id="toggle-admin-mode-btn"
              onClick={() => setViewMode("admin")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition flex items-center gap-1 cursor-pointer ${
                viewMode === "admin" 
                  ? "bg-rose-600 text-white" 
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Admin Panel</span>
            </button>
          </div>

          <button
            id="header-pdf-download-btn"
            onClick={handleDownloadPDF}
            disabled={isGeneratingPdf}
            className="flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 disabled:from-amber-500/50 disabled:to-amber-600/50 disabled:cursor-not-allowed text-slate-950 rounded-lg text-xs font-bold shadow-lg shadow-amber-500/20 transition duration-250 cursor-pointer uppercase tracking-wider shrink-0"
          >
            {isGeneratingPdf ? (
              <Loader2 className="w-4 h-4 text-slate-950 animate-spin" />
            ) : (
              <Download className="w-4 h-4 text-slate-950" />
            )}
            <span>{isGeneratingPdf ? "PDF बन रहा है..." : "PDF डाउनलोड करें"}</span>
          </button>
          <button
            id="header-print-btn"
            onClick={handlePrint}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition duration-250 cursor-pointer shrink-0"
          >
            <Printer className="w-4 h-4 text-slate-400" />
            <span>दस्तावेज प्रिंट (PDF/Print)</span>
          </button>
          <button
            id="header-share-btn"
            onClick={handleShare}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900/50 hover:bg-slate-850 border border-slate-800/80 text-slate-300 rounded-lg text-xs font-medium transition duration-250 cursor-pointer shrink-0"
          >
            <Share2 className="w-4 h-4 text-slate-500" />
            <span>साझा करें (Share)</span>
          </button>
        </div>
      </div>

      {/* Quick Contact Info Strip */}
      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-slate-800 flex flex-wrap gap-y-3 gap-x-6 text-xs text-slate-400 print:text-slate-700 print:border-slate-200 print:mt-4 print:pt-3">
        <div className="flex items-center gap-1.5">
          <Phone className="w-3.5 h-3.5 text-amber-400/80" />
          <span>+91 7275300974, +91 6394918657</span>
        </div>
        <div className="flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-amber-400/80" />
          <span>4/199 EWS, AVC, New Jhunsi, Prayagraj, UP</span>
        </div>
        <div className="ml-auto flex items-center gap-1 text-amber-400/90 font-mono print:hidden">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Professional Standard 2026</span>
        </div>
      </div>
    </header>
    </>
  );
}
