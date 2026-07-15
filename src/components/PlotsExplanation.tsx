/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Users, 
  BookOpen, 
  Layers, 
  Home, 
  UserCheck, 
  Upload, 
  Download, 
  Image as ImageIcon, 
  RefreshCw, 
  FileText, 
  CheckCircle2, 
  ShieldAlert, 
  Sparkles,
  Info
} from "lucide-react";

interface PlotItem {
  num: string;
  title: string;
  icon: React.ReactNode;
  bgClass: string;
  borderColor: string;
  badgeColor: string;
  description: string;
  subNote: string;
}

export default function PlotsExplanation() {
  // 3 Professional presets per product for instant custom look
  const PRESETS: Record<string, { label: string; url: string }[]> = {
    "2.1": [
      { label: "टीम सहयोग (Collaboration)", url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" },
      { label: "व्यावसायिक बैठक (Business Meeting)", url: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80" },
      { label: "नेटवर्किंग नेटवर्क (Digital Connect)", url: "https://images.unsplash.com/photo-1523961131990-5ea7c61b2107?auto=format&fit=crop&w=800&q=80" }
    ],
    "2.2": [
      { label: "स्मार्ट कोर्सेज (Smart E-Courses)", url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80" },
      { label: "कौशल विकास (Skill Development)", url: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80" },
      { label: "डिजिटल लेक्चर (Digital Class)", url: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80" }
    ],
    "2.3": [
      { label: "सिस्टम आर्किटेक्चर (System Structure)", url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80" },
      { label: "करियर ग्रोथ (Career Ladder)", url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80" },
      { label: "प्रबंधन मैट्रिक्स (Business Matrix)", url: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80" }
    ],
    "2.4": [
      { label: "हरित भूमि (Lush Farm Land)", url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80" },
      { label: "प्रीमियम प्रॉपर्टी (Premium Property)", url: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80" },
      { label: "आधुनिक विला (Modern Villa Residence)", url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" }
    ],
    "2.5": [
      { label: "मूवी शूट (Cinematic Shoot)", url: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80" },
      { label: "कलाकार ऑडिशन (Studio Auditions)", url: "https://images.unsplash.com/photo-1518173946687-a4c8a383392c?auto=format&fit=crop&w=800&q=80" },
      { label: "सिनेमा स्क्रीन (Cinema Screen Stage)", url: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80" }
    ]
  };

  const plots: PlotItem[] = [
    {
      num: "2.1",
      title: "लोगों का कंधा (Networking Plot)",
      icon: <Users className="w-5 h-5 text-indigo-600" />,
      bgClass: "from-indigo-50/50 via-white to-slate-50",
      borderColor: "border-indigo-200/60",
      badgeColor: "bg-indigo-100 text-indigo-800 border-indigo-200",
      description:
        "यह नेटवर्किंग और मानवीय संबंधों के आपसी सहयोग की सामूहिक अवधारणा को दर्शाता है। यह दर्शाता है कि एक सुदृढ़ बिजनेस नेटवर्क के निर्माण से व्यावसायिक लक्ष्यों को सुगमता से प्राप्त किया जा सकता है। सामूहिक प्रयास और परस्पर समर्थन ही इस तंत्र का मूल आधार है।",
      subNote: "भर्ती या सहभागिता नियमों के तहत किसी भी प्रकार का भ्रामक प्रचार या अवास्तविक आय के दावे पूरी तरह वर्जित हैं।"
    },
    {
      num: "2.2",
      title: "ऑनलाइन प्रोडक्ट (Online Product Plot)",
      icon: <BookOpen className="w-5 h-5 text-amber-600" />,
      bgClass: "from-amber-50/50 via-white to-slate-50",
      borderColor: "border-amber-200/60",
      badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
      description:
        "यह कम्पनी द्वारा प्रदान किए जाने वाले डिजिटल कोर्सेज और कौशल विकास से संबंधित डिजिटल 'प्लॉट' हैं। इसके अंतर्गत फिल्मों और व्यावसायिक कौशल से संबंधित शिक्षा व तकनीकी प्रशिक्षण दिया जाता है। इसके माध्यम से प्रतिभागी अपनी कलात्मक रुचि को एक व्यावहारिक करियर की ओर ले जा सकते हैं।",
      subNote: "इस ऑनलाइन प्रोडक्ट फ़ीस को किसी प्रकार का गारंटीड निवेश या जॉब सिक्यूरिटी फ़ीस न माना जाए।"
    },
    {
      num: "2.3",
      title: "कम्पनी का सिस्टम (System Level Plot)",
      icon: <Layers className="w-5 h-5 text-emerald-600" />,
      bgClass: "from-emerald-50/50 via-white to-slate-50",
      borderColor: "border-emerald-200/60",
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
      description:
        "कम्पनी के व्यावसायिक पदानुक्रम (Work/Commission Hierarchy) में प्रतिभागी जिस स्तर (Level) पर कार्य करता है, उसे सिस्टम के अनुसार 'प्लॉट' कहा गया है। यह स्तर उसके द्वारा पूरे किए गए लक्ष्यों, कौशल और कार्यकुशलता पर निर्भर करता है, जिससे कमीशन और मानदेय का स्तर तय होता है।",
      subNote: "विभिन्न स्तरों पर मिलने वाली कमीशन दरें एवं लाभ कम्पनी के कार्य नीतियों के अधीन परिवर्तनीय हैं।"
    },
    {
      num: "2.4",
      title: "वास्तविक प्लॉट (Real Estate Plot)",
      icon: <Home className="w-5 h-5 text-rose-600" />,
      bgClass: "from-rose-50/50 via-white to-slate-50",
      borderColor: "border-rose-200/60",
      badgeColor: "bg-rose-100 text-rose-800 border-rose-200",
      description:
        "यह वास्तविक भूमि/प्रॉपर्टी का प्लॉट है, जो भौतिक रूप से उपलब्ध रियल एस्टेट संपत्ति को दर्शाता है। कम्पनी के पास जो रियल एस्टेट प्रोजेक्ट्स या भूमि संपत्तियां हैं, उनकी खरीद, बिक्री और विपणन (Marketing) इस श्रेणी के अंतर्गत आती है। यह पूर्णतः वास्तविक व्यापारिक गतिविधि है।",
      subNote: "वास्तविक प्लॉट के विधिक मालिकाना हक, स्थान, रेरा (RERA) पंजीकरण और प्रोजेक्ट विवरण की लिखित पुष्टि [कम्पनी से आवश्यक] है।"
    },
    {
      num: "2.5",
      title: "फिल्मों में रोल या भूमिका (Film Role Plot)",
      icon: <UserCheck className="w-5 h-5 text-cyan-600" />,
      bgClass: "from-cyan-50/50 via-white to-slate-50",
      borderColor: "border-cyan-200/60",
      badgeColor: "bg-cyan-100 text-cyan-800 border-cyan-200",
      description:
        "विज्ञ पौरुष मोशन पिक्चर्स द्वारा निर्मित की जाने वाली आगामी फिल्मों या डिजिटल शो में मिलने वाली कलात्मक भूमिका को पांचवें प्रकार का 'प्लॉट' कहा गया है। यह प्रतिभागी के प्रदर्शन, प्रशिक्षण पूरा करने, कम्पनी प्रणाली में उनके द्वारा किए गए व्यावहारिक कार्य और योग्यता पर आधारित है।",
      subNote: "किसी को भी फिल्मों में भूमिका मिलने की सौ प्रतिशत गारंटी (Guaranteed Role) नहीं दी जाती है। यह पूरी तरह से पात्रता और निर्देशक की कसौटी पर निर्भर है।"
    }
  ];

  // Global state for thumbnails per product
  const [thumbnails, setThumbnails] = useState<Record<string, string>>({
    "2.1": "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    "2.2": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    "2.3": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
    "2.4": "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    "2.5": "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80",
  });

  // Name state for customized pass certificates
  const [names, setNames] = useState<Record<string, string>>({
    "2.1": "",
    "2.2": "",
    "2.3": "",
    "2.4": "",
    "2.5": "",
  });

  // Success alert notifications for each product
  const [notifications, setNotifications] = useState<Record<string, string>>({});

  // On mount, read stored custom thumbnails from localStorage
  useEffect(() => {
    const updated = { ...thumbnails };
    let changed = false;
    ["2.1", "2.2", "2.3", "2.4", "2.5"].forEach(num => {
      const saved = localStorage.getItem(`vp_plot_thumb_${num}`);
      if (saved) {
        updated[num] = saved;
        changed = true;
      }
    });
    if (changed) {
      setThumbnails(updated);
    }
  }, []);

  const triggerNotification = (num: string, message: string) => {
    setNotifications(prev => ({ ...prev, [num]: message }));
    setTimeout(() => {
      setNotifications(prev => ({ ...prev, [num]: "" }));
    }, 3500);
  };

  // 1. Preset Selector
  const handleSelectPreset = (num: string, url: string) => {
    setThumbnails(prev => {
      const updated = { ...prev, [num]: url };
      localStorage.setItem(`vp_plot_thumb_${num}`, url);
      return updated;
    });
    triggerNotification(num, "📍 थंबनेल सफलतापूर्वक बदल दिया गया!");
  };

  // 2. Custom File Upload (Drag/Select)
  const handleImageUpload = (num: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert("कृपया 2MB से छोटी इमेज अपलोड करें।");
      e.target.value = ""; // clear value so same file can be selected again
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      setThumbnails(prev => {
        const updated = { ...prev, [num]: base64String };
        localStorage.setItem(`vp_plot_thumb_${num}`, base64String);
        return updated;
      });
      triggerNotification(num, "🖼️ आपकी नई थंबनेल फोटो अपलोड हो गई है!");
      e.target.value = ""; // clear value safely after read finishes
    };
    reader.readAsDataURL(file);
  };

  // 3. Reset to Default
  const handleResetDefault = (num: string) => {
    const defaults: Record<string, string> = {
      "2.1": "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
      "2.2": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
      "2.3": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
      "2.4": "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
      "2.5": "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80",
    };
    setThumbnails(prev => {
      const updated = { ...prev, [num]: defaults[num] };
      localStorage.removeItem(`vp_plot_thumb_${num}`);
      return updated;
    });
    triggerNotification(num, "🔄 थंबनेल को डिफ़ॉल्ट रूप पर रीसेट किया गया।");
  };

  // 4. Download Brochure as structured Text File
  const handleDownloadBrochureText = (num: string, title: string, description: string, subNote: string) => {
    const nameInput = names[num];
    const displayName = nameInput.trim() || "विज्ञ पौरुष को-पार्टनर";
    const timestamp = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    const hash = "VP-PL-" + num.replace(".", "") + "-" + Math.random().toString(36).substring(2, 9).toUpperCase();

    const textContent = `===================================================================
                    VIGYA PAURUSH MOTION PICTURES
===================================================================
आधिकारिक उत्पाद आवंटन विवरणिका (Official Product Allotment Brochure)

उत्पाद विवरण (Product Info):
-------------------------------------------------------------------
उत्पाद / प्लॉट संख्या: यूनिट ${num}
उत्पाद श्रेणी नाम: ${title}
आवंटित को-पार्टनर: ${displayName}
सत्यापन कुंजी: ${hash}
जारी समय व दिनांक: ${timestamp} IST
-------------------------------------------------------------------

विस्तृत उत्पाद विवरण (Product Details):
${description}

विधिक अनुपालन एवं चेतावनी घोषणा (Compliance Declaration):
${subNote}

-------------------------------------------------------------------
महत्वपूर्ण चेतावनी:
1. यह उत्पाद आवंटन कंपनी की नीतियों और नियमों के पूर्णतः अधीन है।
2. इसे किसी भी प्रकार की वित्तीय गारंटी या फिक्स्ड गारंटीड रिटर्न की तरह न देखा जाए।
3. कंपनी के सभी निर्णय विधिक रूप से मान्य और अंतिम होंगे।

विज्ञ पौरुष डिजिटल रिकॉर्ड सिस्टम द्वारा स्वतः सत्यापित।
===================================================================`;

    const blob = new Blob([textContent], { type: "text/plain;charset=utf-8" });
    const link = document.createElement("a");
    link.download = `Vigya_Paurush_Product_${num.replace(".", "_")}_Brochure.txt`;
    link.href = URL.createObjectURL(blob);
    link.click();
    triggerNotification(num, "📥 उत्पाद विवरणिका (.TXT) डाउनलोड की गई!");
  };

  // 5. Canvas-based PNG Generator (High Quality Certificate Card)
  const handleDownloadCertificatePNG = (num: string, title: string) => {
    const nameInput = names[num];
    const displayName = nameInput.trim() || "विज्ञ पौरुष को-पार्टनर";
    const thumbnailSrc = thumbnails[num];

    const canvas = document.createElement("canvas");
    canvas.width = 800;
    canvas.height = 460;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // A. Draw elegant clean light theme background
    ctx.fillStyle = "#f8fafc"; // slate-50
    ctx.fillRect(0, 0, 800, 460);

    // B. Draw side decorative accent bar
    ctx.fillStyle = "#f59e0b"; // Amber-500
    ctx.fillRect(0, 0, 16, 460);

    // C. Draw card double border frame
    ctx.strokeStyle = "#e2e8f0"; // slate-200
    ctx.lineWidth = 4;
    ctx.strokeRect(30, 20, 740, 420);

    ctx.strokeStyle = "rgba(245, 158, 11, 0.15)";
    ctx.lineWidth = 1;
    ctx.strokeRect(36, 26, 728, 408);

    // D. Header Branding
    ctx.fillStyle = "#0f172a"; // slate-900
    ctx.font = "bold 22px sans-serif";
    ctx.fillText("VIGYA PAURUSH MOTION PICTURES", 60, 65);

    ctx.fillStyle = "#d97706"; // Amber-600
    ctx.font = "bold 11px monospace";
    ctx.fillText("OFFICIAL BUSINESS PRODUCT ALLOCATION PASS", 60, 88);

    // Separator line
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(60, 105);
    ctx.lineTo(740, 105);
    ctx.stroke();

    // E. Left side text fields
    ctx.fillStyle = "#64748b"; // slate-500
    ctx.font = "bold 10px monospace";
    ctx.fillText("PRODUCT UNIT CATEGORY:", 60, 142);

    ctx.fillStyle = "#1e293b"; // slate-800
    ctx.font = "bold 18px sans-serif";
    ctx.fillText(`PLOT ${num} • ${title.toUpperCase()}`, 60, 172);

    ctx.fillStyle = "#64748b";
    ctx.font = "bold 10px monospace";
    ctx.fillText("ALLOTTED PARTNER / BENEFICIARY:", 60, 222);

    ctx.fillStyle = "#d97706"; // Amber-600 elegant gold name
    ctx.font = "bold 21px sans-serif";
    ctx.fillText(displayName, 60, 254);

    ctx.fillStyle = "#64748b";
    ctx.font = "bold 10px monospace";
    ctx.fillText("SECURE DIGITAL TRANSACTION HASH:", 60, 305);

    const hash = "VP-PL-" + num.replace(".", "") + "-" + Math.random().toString(36).substring(2, 9).toUpperCase();
    ctx.fillStyle = "#334155";
    ctx.font = "bold 13px monospace";
    ctx.fillText(hash, 60, 327);

    ctx.fillStyle = "#64748b";
    ctx.font = "bold 10px monospace";
    ctx.fillText("SYSTEM STAMP & TIMESTAMP:", 60, 365);

    const ts = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    ctx.fillStyle = "#0f172a";
    ctx.font = "12px monospace";
    ctx.fillText(`${ts} (IST)`, 60, 387);

    // F. Right side - Thumbnail Image render with canvas masking
    const drawThumbnail = () => {
      if (thumbnailSrc.startsWith("data:image")) {
        const img = new Image();
        img.src = thumbnailSrc;
        img.onload = () => {
          try {
            ctx.save();
            ctx.beginPath();
            ctx.arc(600, 260, 110, 0, Math.PI * 2, true);
            ctx.closePath();
            ctx.clip();
            ctx.drawImage(img, 490, 150, 220, 220);
            ctx.restore();

            // Circular frame border
            ctx.strokeStyle = "#f59e0b";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(600, 260, 110, 0, Math.PI * 2, true);
            ctx.stroke();

            finalizeDownload();
          } catch (e) {
            drawSealFallback();
            finalizeDownload();
          }
        };
        img.onerror = () => {
          drawSealFallback();
          finalizeDownload();
        };
      } else {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.src = thumbnailSrc;
        img.onload = () => {
          try {
            ctx.save();
            ctx.beginPath();
            ctx.arc(600, 260, 110, 0, Math.PI * 2, true);
            ctx.closePath();
            ctx.clip();
            ctx.drawImage(img, 490, 150, 220, 220);
            ctx.restore();

            ctx.strokeStyle = "#f59e0b";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(600, 260, 110, 0, Math.PI * 2, true);
            ctx.stroke();

            finalizeDownload();
          } catch (err) {
            drawSealFallback();
            finalizeDownload();
          }
        };
        img.onerror = () => {
          drawSealFallback();
          finalizeDownload();
        };
      }
    };

    const drawSealFallback = () => {
      // Golden luxury stamp seal on canvas
      ctx.strokeStyle = "rgba(245, 158, 11, 0.4)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < 360; i += 20) {
        const rad = (i * Math.PI) / 180;
        ctx.moveTo(600, 260);
        ctx.lineTo(600 + Math.cos(rad) * 115, 260 + Math.sin(rad) * 115);
      }
      ctx.stroke();

      const rGrad = ctx.createRadialGradient(600, 260, 10, 600, 260, 95);
      rGrad.addColorStop(0, "#fef3c7"); // Amber-100
      rGrad.addColorStop(0.6, "#f59e0b"); // Amber-500
      rGrad.addColorStop(1, "#b45309"); // Amber-700
      ctx.fillStyle = rGrad;
      ctx.beginPath();
      ctx.arc(600, 260, 90, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(600, 260, 90, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 13px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("VIGYA PAURUSH", 600, 246);
      ctx.fillText("OFFICIAL PASS", 600, 266);
      ctx.font = "bold 9px monospace";
      ctx.fillStyle = "#fef08a";
      ctx.fillText("VERIFIED • SECURED", 600, 286);
      ctx.textAlign = "left"; // Reset alignment
    };

    const finalizeDownload = () => {
      try {
        const link = document.createElement("a");
        link.download = `VP_Product_${num.replace(".", "_")}_Allotment_Card.png`;
        link.href = canvas.toDataURL("image/png");
        link.click();
        triggerNotification(num, "🎨 डिजिटल प्रमाणपत्र पास डाउनलोड हो गया!");
      } catch (err) {
        alert("सुरक्षित ब्राउज़र नीतियों के कारण पास डाउनलोड सीमित है। कृपया विस्तृत 'डिजिटल विवरणिका डाउनलोड' बटन का उपयोग करें।");
      }
    };

    drawThumbnail();
  };

  return (
    <section id="plot-2-1" className="bg-slate-100 py-16 px-4 md:px-6 border-b border-slate-200 scroll-mt-16 print:py-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-800 text-xs font-bold uppercase tracking-wider rounded-full mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>उत्पाद विवरणिका (Product Portfolio)</span>
          </span>
          <h2 className="text-2xl md:text-3.5xl font-display font-black text-slate-900 tracking-tight">
            कम्पनी में बताए गए पाँच प्रकार के "उत्पाद / प्लॉट"
          </h2>
          <p className="text-slate-500 text-xs md:text-sm mt-2 max-w-2xl mx-auto leading-relaxed">
            प्रत्येक उत्पाद को नीचे पृथक अनुभाग (Section) के रूप में प्रस्तुत किया गया है। आप अपनी सुविधानुसार प्रत्येक प्रोडक्ट का थंबनेल बदल सकते हैं और स्वयं का आधिकारिक डिजिटल रसीद कार्ड भी डाउनलोड कर सकते हैं।
          </p>
        </div>

        {/* Separated Product Sections list */}
        <div className="space-y-12">
          {plots.map((plot, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={plot.num}
                id={`product-section-${plot.num.replace(".", "-")}`}
                className={`p-6 md:p-8 rounded-2xl border border-slate-200 shadow-md bg-gradient-to-br ${plot.bgClass} relative overflow-hidden transition-all duration-300`}
              >
                {/* Visual Number Backdrop */}
                <div className="absolute right-6 top-4 text-7xl font-mono font-black text-slate-400/10 select-none pointer-events-none">
                  {plot.num}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                  
                  {/* Left Column (Text and Action forms) - Takes 7/12 */}
                  <div className={`lg:col-span-7 space-y-5 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                    
                    {/* Badge and Title */}
                    <div className="space-y-1.5">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[10px] font-bold border ${plot.badgeColor}`}>
                        {plot.icon}
                        <span>उत्पाद संख्या (Unit) {plot.num}</span>
                      </span>
                      <h3 className="text-lg md:text-xl font-bold text-slate-900 flex items-center gap-2">
                        <span>{plot.title}</span>
                      </h3>
                    </div>

                    {/* Detailed Product Description */}
                    <p className="text-slate-650 text-xs md:text-sm leading-relaxed text-justify font-medium">
                      {plot.description}
                    </p>

                    {/* Direct statutory disclaimers */}
                    <div className="p-3 bg-white/90 border border-slate-200 rounded-xl flex items-start gap-2.5">
                      <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="block text-[9px] uppercase font-bold text-amber-700 tracking-wider">व्यावसायिक स्पष्टता घोषणा (Compliance Declaration)</span>
                        <p className="text-[11px] text-slate-500 leading-relaxed italic">{plot.subNote}</p>
                      </div>
                    </div>

                    {/* Certificate Form and Buttons */}
                    <div className="bg-white p-4 rounded-xl border border-slate-200/60 shadow-xs space-y-3">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                        <span className="text-[10px] uppercase font-black tracking-wider text-slate-400">आधिकारिक पास प्रमाणपत्र डाउनलोड करें</span>
                        <span className="text-[9px] font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">सत्यापित प्रणाली</span>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-[10px] uppercase font-bold text-slate-500">
                          पास पर मुद्रित करने हेतु अपना नाम लिखें:
                        </label>
                        <input
                          type="text"
                          placeholder="उदा: राम सिंह गौतम"
                          value={names[plot.num]}
                          onChange={(e) => setNames(prev => ({ ...prev, [plot.num]: e.target.value }))}
                          className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-amber-500 font-medium"
                          id={`input-name-${plot.num.replace(".", "-")}`}
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => handleDownloadBrochureText(plot.num, plot.title, plot.description, plot.subNote)}
                          className="py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 font-bold text-[11px] rounded-lg border border-slate-200 transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                          id={`dl-brochure-btn-${plot.num.replace(".", "-")}`}
                        >
                          <FileText className="w-3.5 h-3.5 text-slate-400" />
                          <span>विवरणिका (.TXT Download)</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDownloadCertificatePNG(plot.num, plot.title)}
                          className="py-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold text-[11px] rounded-lg transition flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                          id={`dl-card-btn-${plot.num.replace(".", "-")}`}
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>प्रमाणपत्र (Card PNG Download)</span>
                        </button>
                      </div>
                    </div>

                  </div>

                  {/* Right Column (Thumbnail and Customizer Controls) - Takes 5/12 */}
                  <div className={`lg:col-span-5 space-y-4 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                    
                    {/* THUMBNAIL WRAPPER */}
                    <div className="relative group rounded-xl overflow-hidden border border-slate-200 bg-slate-200 aspect-[4/3] shadow-md">
                      <img 
                        src={thumbnails[plot.num]} 
                        alt={plot.title} 
                        className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                        id={`display-img-${plot.num.replace(".", "-")}`}
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                      
                      {/* File Uploader overlay trigger using native nested label */}
                      <label 
                        className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/70 opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer text-center p-4 gap-1 w-full h-full border-0"
                      >
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleImageUpload(plot.num, e)}
                        />
                        <Upload className="w-7 h-7 text-amber-400 animate-bounce" />
                        <span className="text-xs font-bold text-white uppercase tracking-wider">गैलरी से नई फोटो चुनें</span>
                        <span className="text-[9px] text-slate-300 italic">अधिकतम: 2MB</span>
                      </label>

                      {/* Display stamp label */}
                      <div className="absolute top-2.5 left-2.5 bg-slate-900/85 backdrop-blur-xs border border-slate-700 text-[9px] font-mono font-bold text-amber-400 px-2 py-0.5 rounded shadow">
                        UNIT {plot.num} THUMBNAIL
                      </div>
                    </div>

                    {/* CUSTOMIZER CONTROLS */}
                    <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 shadow-xs space-y-3">
                      
                      {/* Presets Grid */}
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                          <ImageIcon className="w-3.5 h-3.5 text-amber-500" />
                          <span>प्रीमियम थंबनेल प्रीसेट चुनें:</span>
                        </span>
                        
                        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
                          {PRESETS[plot.num]?.map((preset, presetIdx) => {
                            const isSelected = thumbnails[plot.num] === preset.url;
                            return (
                              <button
                                key={presetIdx}
                                type="button"
                                onClick={() => handleSelectPreset(plot.num, preset.url)}
                                className={`px-2 py-1 rounded text-[10px] font-semibold transition shrink-0 cursor-pointer ${
                                  isSelected 
                                    ? "bg-amber-500 text-slate-950 border border-amber-400 font-bold" 
                                    : "bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200 hover:text-slate-800"
                                }`}
                                title={preset.label}
                              >
                                {preset.label.split(" (")[0]}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Manual upload and reset action row */}
                      <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2 text-[10px]">
                        <div>
                          <label
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-800 rounded-lg font-bold cursor-pointer transition shadow-xs text-[10px]"
                          >
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => handleImageUpload(plot.num, e)}
                            />
                            <Upload className="w-3 h-3 text-amber-500" />
                            <span>गैलरी से अपलोड करें</span>
                          </label>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleResetDefault(plot.num)}
                          className="inline-flex items-center gap-1 px-1.5 py-1 text-slate-400 hover:text-rose-600 transition cursor-pointer font-bold"
                          title="मूल डिफ़ॉल्ट थंबनेल रीसेट करें"
                        >
                          <RefreshCw className="w-3 h-3" />
                          <span>डिफ़ॉल्ट रीसेट</span>
                        </button>
                      </div>

                      {/* Success Feedback notifications */}
                      {notifications[plot.num] && (
                        <div className="text-[10px] text-emerald-800 bg-emerald-50 border border-emerald-200 p-2 rounded-lg flex items-center gap-1.5 animate-fadeIn">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{notifications[plot.num]}</span>
                        </div>
                      )}

                    </div>

                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Elegant Bottom CTA to clarify queries */}
        <div className="mt-12 text-center" id="plots-clarifications-redirect">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-5 rounded-xl border border-slate-200 bg-white shadow-xs max-w-2xl mx-auto text-left">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-amber-500/10 text-amber-700 rounded-xl">
                <Info className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">क्या आपको किसी उत्पाद/प्लॉट में विधिक शंका है?</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  सभी प्रकार के प्लॉट विवरण कंपनी के प्रमाणित कानूनी दिशानिर्देशों पर आधारित हैं। विस्तृत स्पष्टीकरण नीचे देखें।
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                const el = document.getElementById("section-clarifications");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-4 py-1.5 bg-slate-950 hover:bg-slate-850 text-white font-bold text-[11px] rounded-lg transition shrink-0 cursor-pointer flex items-center gap-1 shadow"
            >
              <span>स्पष्टीकरण पढ़ें</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
