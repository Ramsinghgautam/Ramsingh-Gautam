/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Film, 
  Camera, 
  PenTool, 
  User, 
  Sliders, 
  Monitor, 
  Play, 
  Award, 
  Upload, 
  Download, 
  Image as ImageIcon, 
  RefreshCw, 
  FileText, 
  CheckCircle2, 
  ShieldAlert, 
  Sparkles,
  Search,
  Eye
} from "lucide-react";

interface FilmProductItem {
  id: string;
  role: string;
  engRole: string;
  fee: number;
  icon: React.ReactNode;
  bgClass: string;
  borderColor: string;
  badgeColor: string;
  textAccent: string;
  description: string;
  subNote: string;
}

export default function FilmRolesExplanation() {
  const [searchQuery, setSearchQuery] = useState("");
  
  // 3 Custom Unsplash presets per Film Role Product
  const PRESETS: Record<string, { label: string; url: string }[]> = {
    "1": [
      { label: "प्रोडक्शन क्रू (Production Crew)", url: "https://images.unsplash.com/photo-1542204172-e7052809a1a4?auto=format&fit=crop&w=800&q=80" },
      { label: "सेट लाइट्स (Stage Crew Lights)", url: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80" },
      { label: "सहायक उपकरण (Production Help)", url: "https://images.unsplash.com/photo-1505236858219-8359eb29e3a9?auto=format&fit=crop&w=800&q=80" }
    ],
    "2": [
      { label: "सिनेमा कैमरा (Cinema Camera Rig)", url: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80" },
      { label: "डीएसएलआर शूट (DSLR Photo Shoot)", url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80" },
      { label: "स्टूडियो सेशन (Studio Photo Session)", url: "https://images.unsplash.com/photo-1453060113865-968ce1ad0a72?auto=format&fit=crop&w=800&q=80" }
    ],
    "3": [
      { label: "स्क्रिप्ट लेखन (Script Writing Notes)", url: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80" },
      { label: "टाइपराइटर ड्राफ्ट (Vintage Typewriter)", url: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80" },
      { label: "पटकथा विकास (Screenplay Development)", url: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=800&q=80" }
    ],
    "4": [
      { label: "अभिनय मंच (Acting Performance)", url: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80" },
      { label: "स्पॉटलाइट थियेटर (Theater Spotlight)", url: "https://images.unsplash.com/photo-1460881680858-30d872d5b530?auto=format&fit=crop&w=800&q=80" },
      { label: "स्टूडियो पोर्ट्रेट (Actor Profile Shoot)", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80" }
    ],
    "5": [
      { label: "क्रिएटिव मीटिंग (Supervisor Sync)", url: "https://images.unsplash.com/photo-1531535934027-667f6db87590?auto=format&fit=crop&w=800&q=80" },
      { label: "एडिटिंग कंसोल (Video Editing Suite)", url: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80" },
      { label: "सेट लॉजिस्टिक्स (Production Logistics)", url: "https://images.unsplash.com/photo-1540317580114-ed684c82b71d?auto=format&fit=crop&w=800&q=80" }
    ],
    "6": [
      { label: "सिनेमा सीट चेयर (Director's Set Chair)", url: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80" },
      { label: "साउंड मिक्सिंग (Sound Console)", url: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=80" },
      { label: "शेड्यूल प्लानिंग (Production Meeting)", url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80" }
    ],
    "7": [
      { label: "क्लैपबोर्ड एक्शन (Director Clapboard)", url: "https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?auto=format&fit=crop&w=800&q=80" },
      { label: "एक्टर्स गाइडेंस (Directing Actors)", url: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80" },
      { label: "प्रोफेशनल स्क्रीन (Professional Movie Screen)", url: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80" }
    ],
    "8": [
      { label: "एग्जीक्यूटिव बोर्ड (Executive Board Meeting)", url: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80" },
      { label: "प्रेस कॉन्फ्रेंस (Press Release event)", url: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&q=80" },
      { label: "फिल्म अवार्ड रील (Cinema Award Reel)", url: "https://images.unsplash.com/photo-1518173946687-a4c8a383392c?auto=format&fit=crop&w=800&q=80" }
    ]
  };

  const filmProducts: FilmProductItem[] = [
    {
      id: "1",
      role: "स्पॉट बॉय",
      engRole: "Spot Boy Product",
      fee: 5000,
      icon: <User className="w-5 h-5 text-zinc-600" />,
      bgClass: "from-zinc-50/70 via-white to-slate-50",
      borderColor: "border-zinc-200/60",
      badgeColor: "bg-zinc-100 text-zinc-800 border-zinc-200",
      textAccent: "text-zinc-700",
      description: "फिल्म सेट पर प्रारंभिक सहायता, प्रोडक्शन मैनेजमेंट और ऑन-लोकेशन कार्यों के बुनियादी प्रबंधन कौशल सीखने हेतु कंपनी का आधारभूत ऑनलाइन प्रोडक्ट/कोर्स। इसके तहत कला और व्यवस्था का संतुलित प्रशिक्षण दिया जाता है।",
      subNote: "इस प्रोडक्ट फ़ीस का भुगतान केवल डिजिटल पाठ्यक्रम और प्रारंभिक मार्गदर्शन के लिए है, इसे किसी प्रकार की सुनिश्चित सरकारी अथवा निजी नौकरी न समझा जाए।"
    },
    {
      id: "2",
      role: "फोटोग्राफी/वीडियोग्राफी",
      engRole: "Photography & Videography Product",
      fee: 10000,
      icon: <Camera className="w-5 h-5 text-blue-600" />,
      bgClass: "from-blue-50/50 via-white to-slate-50",
      borderColor: "border-blue-200/60",
      badgeColor: "bg-blue-100 text-blue-800 border-blue-200",
      textAccent: "text-blue-700",
      description: "सिनेमैटोग्राफी, लाइटिंग तकनीक, कैमरा संचालन और डिजिटल फोटोग्राफी के उच्च स्तरीय कौशलों का ऑनलाइन पाठ्यक्रम। इसमें मॉडर्न कैमरा गियर हैंडलिंग और लाइटिंग सेंस का व्यावहारिक प्रशिक्षण मिलता है।",
      subNote: "कोर्स पूरा होने के बाद कलात्मक मूल्यांकन किया जाएगा। फिल्मों में छायांकन का कार्य पूर्णतः प्रतिभा और निर्देशक की जरूरत पर आधारित होता है।"
    },
    {
      id: "3",
      role: "कहानीकार",
      engRole: "Screenwriter & Storyteller Product",
      fee: 20000,
      icon: <PenTool className="w-5 h-5 text-indigo-600" />,
      bgClass: "from-indigo-50/50 via-white to-slate-50",
      borderColor: "border-indigo-200/60",
      badgeColor: "bg-indigo-100 text-indigo-800 border-indigo-200",
      textAccent: "text-indigo-700",
      description: "स्क्रिप्ट राइटिंग, पटकथा लेखन, संवाद निर्माण, थियरी ऑफ़ ड्रामा और सिनेमाई कहानी संरचना विकास से संबंधित उच्च स्तरीय डिजिटल प्रशिक्षण कोर्सेज। यह नए लेखकों को सिनेमाई परिदृश्य से अवगत कराता है।",
      subNote: "कोर्स के तहत सबमिट की गई स्क्रिप्ट्स को कंपनी के रचनात्मक बोर्ड द्वारा परखा जाएगा। किसी भी स्क्रिप्ट के व्यावसायिक फिल्म निर्माण हेतु चयन की 100% गारंटी नहीं है।"
    },
    {
      id: "4",
      role: "आर्टिस्ट",
      engRole: "Acting Artist Course Product",
      fee: 30000,
      icon: <Sparkles className="w-5 h-5 text-purple-600" />,
      bgClass: "from-purple-50/50 via-white to-slate-50",
      borderColor: "border-purple-200/60",
      badgeColor: "bg-purple-100 text-purple-800 border-purple-200",
      textAccent: "text-purple-700",
      description: "अभिनय (Acting), चेहरे के हाव-भाव, संवाद प्रदायगी (Diction), वॉयस मॉड्युलेशन और थिएटर आर्ट्स से संबंधित विशिष्ट ऑनलाइन एवं वीडियो-आधारित व्यावसायिक पाठ्यक्रम।",
      subNote: "ऑडिशन प्रक्रिया स्वतंत्र है। कोर्स पूरा करने पर मिलने वाला डिजिटल प्रमाणपत्र आपको कलाकारों के डेटाबेस में स्थान देता है, पर विशिष्ट किरदारों में चयन निर्देशक की कसौटी पर निर्भर है।"
    },
    {
      id: "5",
      role: "प्रोडक्शन सुपरवाइजर",
      engRole: "Production Supervisor Product",
      fee: 40000,
      icon: <Sliders className="w-5 h-5 text-emerald-600" />,
      bgClass: "from-emerald-50/50 via-white to-slate-50",
      borderColor: "border-emerald-200/60",
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
      textAccent: "text-emerald-700",
      description: "फिल्म निर्माण के प्रबंधन, बजट नियोजन, सेट लॉजिस्टिक्स, क्रू को-ऑर्डिनेशन और ऑन-लोकेशन सुरक्षा पर्यवेक्षण के कौशलों का व्यावहारिक ऑनलाइन मैनेजमेंट कोर्सेज।",
      subNote: "विभिन्न स्तरों पर मिलने वाले मानदेय, इंसेंटिव एवं कमीशन की दरें पूर्णतः कंपनी की व्यावसायिक विकास नीतियों और आपके वास्तविक कार्य प्रदर्शन के अधीन परिवर्तनीय हैं।"
    },
    {
      id: "6",
      role: "प्रोडक्शन मैनेजर",
      engRole: "Production Manager Product",
      fee: 50000,
      icon: <Monitor className="w-5 h-5 text-cyan-600" />,
      bgClass: "from-cyan-50/50 via-white to-slate-50",
      borderColor: "border-cyan-200/60",
      badgeColor: "bg-cyan-100 text-cyan-800 border-cyan-200",
      textAccent: "text-cyan-700",
      description: "फिल्म वित्तपोषण, शेड्यूलिंग, वेन्यू कास्टिंग मैनेजमेंट, कानूनी दस्तावेजीकरण और समग्र फिल्म प्रोजेक्ट कोऑर्डिनेशन का अति उच्च स्तरीय और प्रमाणिक डिजिटल मैनेजमेंट पाठ्यक्रम।",
      subNote: "यह शुल्क शुद्ध रूप से पाठ्यक्रम का है। इस शुल्क का उपयोग किसी प्रकार के शेयर, निवेश या रियल एस्टेट स्कीम के रूप में नहीं किया जाता है।"
    },
    {
      id: "7",
      role: "डायरेक्टर",
      engRole: "Film Director Masterclass",
      fee: 60000,
      icon: <Play className="w-5 h-5 text-amber-600" />,
      bgClass: "from-amber-50/50 via-white to-slate-50",
      borderColor: "border-amber-200/60",
      badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
      textAccent: "text-amber-700",
      description: "फिल्म निर्देशन, कैमरा एंगल, शॉट डिवीजन, क्रिएटिव कंट्रोल, एक्टिंग एक्सट्रैक्शन और विजुअल स्टोरीटेलिंग के सिद्धांतों का प्रीमियम डायरेक्टर्स मास्टरक्लास कोर्स।",
      subNote: "मास्टरक्लास पूरा होने पर स्वतः ही निर्देशित करने का अवसर नहीं मिलता। प्रतिभागी को अपने प्रोजेक्ट्स की विस्तृत रूपरेखा रचनात्मक टीम के समक्ष प्रस्तुत करनी होगी।"
    },
    {
      id: "8",
      role: "निर्माता",
      engRole: "Film Executive Producer Guide",
      fee: 70000,
      icon: <Award className="w-5 h-5 text-rose-600" />,
      bgClass: "from-rose-50/50 via-white to-slate-50",
      borderColor: "border-rose-200/60",
      badgeColor: "bg-rose-100 text-rose-800 border-rose-200",
      textAccent: "text-rose-700",
      description: "फिल्म डिस्ट्रीब्यूशन, पीआर और मार्केटिंग, स्पॉन्सरशिप्स, रेवेन्यू मॉडल्स और सिनेमाई व्यावसायिक साम्राज्य स्थापित करने के उत्कृष्ट और व्यापक सिद्धांतों का मास्टर बिजनेस गाइड।",
      subNote: "सहभागिता के बाद कमीशन के रूप में होने वाली आय पूरी तरह से आपके द्वारा संचालित प्रोडक्ट बिक्री तथा अंकों के अर्जन पर आधारित है, फिक्स्ड कमीशन का दावा वर्जित है।"
    }
  ];

  // Thumbnail image states for each of the 8 film roles
  const [thumbnails, setThumbnails] = useState<Record<string, string>>({
    "1": "https://images.unsplash.com/photo-1542204172-e7052809a1a4?auto=format&fit=crop&w=800&q=80",
    "2": "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80",
    "3": "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
    "4": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
    "5": "https://images.unsplash.com/photo-1531535934027-667f6db87590?auto=format&fit=crop&w=800&q=80",
    "6": "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80",
    "7": "https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?auto=format&fit=crop&w=800&q=80",
    "8": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
  });

  // Name states for custom printing on downloadable cards
  const [names, setNames] = useState<Record<string, string>>({
    "1": "", "2": "", "3": "", "4": "", "5": "", "6": "", "7": "", "8": ""
  });

  // Training Video URLs (Default to requested or cinematic lessons)
  const [videoUrls, setVideoUrls] = useState<Record<string, string>>({
    "1": "https://www.youtube.com/watch?v=R8b-qTkaYIQ",
    "2": "https://www.youtube.com/watch?v=nBguxNLMZqM", // Requested YouTube Video URL
    "3": "https://www.youtube.com/watch?v=nBguxNLMZqM", // Requested YouTube Video URL
    "4": "https://www.youtube.com/watch?v=GUGSx0hcW2E", // Requested YouTube Video URL
    "5": "https://www.youtube.com/watch?v=GUGSx0hcW2E", // Requested YouTube Video URL
    "6": "https://www.youtube.com/watch?v=-KKfIgPyu8Q", // Requested YouTube Video URL
    "7": "https://www.youtube.com/watch?v=adUXs_4v3IA", // Requested YouTube Video URL
    "8": "https://www.youtube.com/watch?v=Cm-_dcM48PE", // Requested YouTube Video URL
  });

  // Active inline video players states
  const [activeVideoPlayer, setActiveVideoPlayer] = useState<Record<string, boolean>>({});

  // Individual notification banners
  const [notifications, setNotifications] = useState<Record<string, string>>({});

  // Sync state from localStorage on load
  useEffect(() => {
    const updated = { ...thumbnails };
    let changed = false;
    ["1", "2", "3", "4", "5", "6", "7", "8"].forEach(id => {
      const saved = localStorage.getItem(`vp_film_thumb_${id}`);
      if (saved) {
        updated[id] = saved;
        changed = true;
      }
    });
    if (changed) {
      setThumbnails(updated);
    }

    const updatedVideos = { ...videoUrls };
    let videosChanged = false;
    ["1", "2", "3", "4", "5", "6", "7", "8"].forEach(id => {
      const savedVideo = localStorage.getItem(`vp_film_video_${id}`);
      if (savedVideo) {
        updatedVideos[id] = savedVideo;
        videosChanged = true;
      }
    });
    if (videosChanged) {
      setVideoUrls(updatedVideos);
    }
  }, []);

  const triggerNotification = (id: string, message: string) => {
    setNotifications(prev => ({ ...prev, [id]: message }));
    setTimeout(() => {
      setNotifications(prev => ({ ...prev, [id]: "" }));
    }, 3500);
  };

  // Helper to extract YouTube video ID robustly
  const getYouTubeId = (url: string) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  // Helper to apply YouTube thumbnail
  const handleUseYouTubeThumbnail = (id: string, url: string) => {
    const ytId = getYouTubeId(url);
    if (ytId) {
      const thumbUrl = `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`;
      setThumbnails(prev => {
        const updated = { ...prev, [id]: thumbUrl };
        localStorage.setItem(`vp_film_thumb_${id}`, thumbUrl);
        return updated;
      });
      triggerNotification(id, "🎬 यूट्यूब वीडियो थंबनेल सफलतापूर्वक लागू किया गया!");
    } else {
      triggerNotification(id, "⚠️ अमान्य यूट्यूब लिंक!");
    }
  };

  // Helper to update video URL dynamically
  const handleUpdateVideoUrl = (id: string, value: string) => {
    setVideoUrls(prev => {
      const updated = { ...prev, [id]: value };
      localStorage.setItem(`vp_film_video_${id}`, value);
      return updated;
    });
  };

  // Toggle Player
  const toggleVideoPlayer = (id: string) => {
    setActiveVideoPlayer(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // 1. Choose preset
  const handleSelectPreset = (id: string, url: string) => {
    setThumbnails(prev => {
      const updated = { ...prev, [id]: url };
      localStorage.setItem(`vp_film_thumb_${id}`, url);
      return updated;
    });
    triggerNotification(id, "📍 थंबनेल सफलतापूर्वक बदल दिया गया!");
  };

  // 2. Custom file upload
  const handleImageUpload = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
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
        const updated = { ...prev, [id]: base64String };
        localStorage.setItem(`vp_film_thumb_${id}`, base64String);
        return updated;
      });
      triggerNotification(id, "🖼️ आपकी नई थंबनेल फोटो अपलोड हो गई है!");
      e.target.value = ""; // clear value safely after read finishes
    };
    reader.readAsDataURL(file);
  };

  // 3. Reset image to default Unsplash URL
  const handleResetDefault = (id: string) => {
    const defaults: Record<string, string> = {
      "1": "https://images.unsplash.com/photo-1542204172-e7052809a1a4?auto=format&fit=crop&w=800&q=80",
      "2": "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80",
      "3": "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
      "4": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
      "5": "https://images.unsplash.com/photo-1531535934027-667f6db87590?auto=format&fit=crop&w=800&q=80",
      "6": "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80",
      "7": "https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?auto=format&fit=crop&w=800&q=80",
      "8": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    };
    setThumbnails(prev => {
      const updated = { ...prev, [id]: defaults[id] };
      localStorage.removeItem(`vp_film_thumb_${id}`);
      return updated;
    });
    triggerNotification(id, "🔄 थंबनेल को डिफ़ॉल्ट रूप पर रीसेट किया गया।");
  };

  // 4. Download Brochure .TXT file
  const handleDownloadTextBrochure = (item: FilmProductItem) => {
    const nameInput = names[item.id];
    const displayName = nameInput.trim() || "विज्ञ पौरुष फिल्म को-पार्टनर";
    const timestamp = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    const hash = "VP-FLM-" + item.id + "-" + Math.random().toString(36).substring(2, 9).toUpperCase();

    const textContent = `===================================================================
                    VIGYA PAURUSH MOTION PICTURES
===================================================================
आधिकारिक डिजिटल फिल्म प्रोडक्ट विवरणिका (Official Film Product Brochure)

उत्पाद एवं प्रशिक्षण विवरण (Product & Training Info):
-------------------------------------------------------------------
उत्पाद आईडी: VP-F-0${item.id}
भूमिका / विधा नाम: ${item.role} (${item.engRole})
ऑनलाइन प्रोडक्ट फीस: ₹${item.fee.toLocaleString("en-IN")}
आवंटित को-पार्टनर: ${displayName}
सत्यापन कोड (Security Key): ${hash}
जारी तिथि व समय: ${timestamp} IST
-------------------------------------------------------------------

विस्तृत विवरण (Detailed Overview):
${item.description}

विधिक स्पष्टीकरण एवं अनुपालन (Legal Disclaimer):
${item.subNote}

-------------------------------------------------------------------
महत्वपूर्ण नियम एवं चेतावनी:
1. यह ऑनलाइन प्रोडक्ट फ़ीस केवल विशिष्ट विधा के वीडियो कोर्सेज, मार्गदर्शन और डिजिटल प्रमाण-पत्र के लिए है।
2. इसे किसी भी प्रकार की फिक्स्ड सैलरी, फिक्स्ड जॉब गारंटी, या फिक्स्ड रिटर्न के रूप में न माना जाए।
3. अंकों (Points) के अर्जन और कंपनी की विधिक प्रणाली के अनुसार ही आगे का मानदेय तय होगा।

विज्ञ पौरुष मोशन पिक्चर्स डिजिटल सुरक्षा विंग द्वारा स्वतः सत्यापित।
===================================================================`;

    const blob = new Blob([textContent], { type: "text/plain;charset=utf-8" });
    const link = document.createElement("a");
    link.download = `Vigya_Paurush_Film_Product_${item.role.replace("/", "_")}_Brochure.txt`;
    link.href = URL.createObjectURL(blob);
    link.click();
    triggerNotification(item.id, "📥 डिजिटल विवरणिका (.TXT) डाउनलोड की गई!");
  };

  // 5. Canvas-based custom PNG Generator
  const handleDownloadPNGPass = (item: FilmProductItem) => {
    const nameInput = names[item.id];
    const displayName = nameInput.trim() || "विज्ञ पौरुष फिल्म को-पार्टनर";
    const thumbnailSrc = thumbnails[item.id];

    const canvas = document.createElement("canvas");
    canvas.width = 800;
    canvas.height = 460;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Background
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 800, 460);

    // Sidebar gradient accent color
    const sideGrad = ctx.createLinearGradient(0, 0, 16, 460);
    sideGrad.addColorStop(0, "#3b82f6"); // Blue-500
    sideGrad.addColorStop(1, "#1d4ed8"); // Blue-700
    ctx.fillStyle = sideGrad;
    ctx.fillRect(0, 0, 16, 460);

    // Borders
    ctx.strokeStyle = "#cbd5e1"; // slate-300
    ctx.lineWidth = 4;
    ctx.strokeRect(30, 20, 740, 420);

    ctx.strokeStyle = "rgba(59, 130, 246, 0.15)";
    ctx.lineWidth = 1;
    ctx.strokeRect(36, 26, 728, 408);

    // Brand Name Header
    ctx.fillStyle = "#0f172a"; // slate-900
    ctx.font = "bold 22px sans-serif";
    ctx.fillText("VIGYA PAURUSH MOTION PICTURES", 60, 65);

    ctx.fillStyle = "#2563eb"; // Blue-600
    ctx.font = "bold 11px monospace";
    ctx.fillText("OFFICIAL FILM PRODUCT TRAINING PASS", 60, 88);

    // Divider line
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(60, 105);
    ctx.lineTo(740, 105);
    ctx.stroke();

    // Data Fields
    ctx.fillStyle = "#64748b"; // slate-500
    ctx.font = "bold 10px monospace";
    ctx.fillText("FILM PRODUCT / DESIGNATION:", 60, 142);

    ctx.fillStyle = "#1e293b"; // slate-800
    ctx.font = "bold 18px sans-serif";
    ctx.fillText(`${item.role.toUpperCase()} (₹${item.fee.toLocaleString("en-IN")})`, 60, 172);

    ctx.fillStyle = "#64748b";
    ctx.font = "bold 10px monospace";
    ctx.fillText("REGISTERED CO-PARTNER NAME:", 60, 222);

    ctx.fillStyle = "#2563eb"; // Blue-600 elegant name
    ctx.font = "bold 21px sans-serif";
    ctx.fillText(displayName, 60, 254);

    ctx.fillStyle = "#64748b";
    ctx.font = "bold 10px monospace";
    ctx.fillText("SECURE DIGITAL TRANSACTION HASH:", 60, 305);

    const hash = "VP-FLM-" + item.id + "-" + Math.random().toString(36).substring(2, 9).toUpperCase();
    ctx.fillStyle = "#334155";
    ctx.font = "bold 13px monospace";
    ctx.fillText(hash, 60, 327);

    ctx.fillStyle = "#64748b";
    ctx.font = "bold 10px monospace";
    ctx.fillText("SYSTEM TIMESTAMP:", 60, 365);

    const ts = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    ctx.fillStyle = "#0f172a";
    ctx.font = "12px monospace";
    ctx.fillText(`${ts} (IST)`, 60, 387);

    // Draw Thumbnail with circular masking
    const drawThumbnailImage = () => {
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

            ctx.strokeStyle = "#3b82f6";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(600, 260, 110, 0, Math.PI * 2, true);
            ctx.stroke();

            finalizePNG();
          } catch (e) {
            drawStampSealFallback();
            finalizePNG();
          }
        };
        img.onerror = () => {
          drawStampSealFallback();
          finalizePNG();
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

            ctx.strokeStyle = "#3b82f6";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(600, 260, 110, 0, Math.PI * 2, true);
            ctx.stroke();

            finalizePNG();
          } catch (err) {
            drawStampSealFallback();
            finalizePNG();
          }
        };
        img.onerror = () => {
          drawStampSealFallback();
          finalizePNG();
        };
      }
    };

    const drawStampSealFallback = () => {
      // Classic elegant blue production seal stamp
      ctx.strokeStyle = "rgba(59, 130, 246, 0.4)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < 360; i += 20) {
        const rad = (i * Math.PI) / 180;
        ctx.moveTo(600, 260);
        ctx.lineTo(600 + Math.cos(rad) * 115, 260 + Math.sin(rad) * 115);
      }
      ctx.stroke();

      const rGrad = ctx.createRadialGradient(600, 260, 10, 600, 260, 95);
      rGrad.addColorStop(0, "#eff6ff"); // Blue-50
      rGrad.addColorStop(0.6, "#3b82f6"); // Blue-500
      rGrad.addColorStop(1, "#1d4ed8"); // Blue-700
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
      ctx.fillText("MOTION PICTURES", 600, 266);
      ctx.font = "bold 9px monospace";
      ctx.fillStyle = "#93c5fd";
      ctx.fillText("OFFICIAL STAMP", 600, 286);
      ctx.textAlign = "left"; // Reset alignment
    };

    const finalizePNG = () => {
      try {
        const link = document.createElement("a");
        link.download = `VP_Film_Product_${item.role.replace("/", "_")}_Pass.png`;
        link.href = canvas.toDataURL("image/png");
        link.click();
        triggerNotification(item.id, "🎨 फिल्म प्रोडक्ट ट्रेनिंग पास डाउनलोड हो गया!");
      } catch (err) {
        alert("सुरक्षित ब्राउज़र सुरक्षा नीतियों के कारण पास डाउनलोड सीमित है। कृपया विस्तृत 'विवरणिका डाउनलोड (.TXT)' का उपयोग करें।");
      }
    };

    drawThumbnailImage();
  };

  const filteredProducts = filmProducts.filter(p => 
    p.role.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.engRole.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8" id="divided-film-roles-sections">
      
      {/* Real-time search filter */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
        <div>
          <h4 className="text-sm font-black text-slate-800">फ़िल्म भूमिका श्रेणी वार उत्पाद चयन सूची</h4>
          <p className="text-[11px] text-slate-500 mt-0.5">सभी 8 उत्पादों के पृथक अनुभागों को नीचे खोजें या फ़िल्टर करें:</p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="भूमिका खोजें (जैसे: स्पॉट बॉय, आर्टिस्ट)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 bg-white border border-slate-300 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 hover:text-slate-700 font-bold"
            >
              साफ़ करें
            </button>
          )}
        </div>
      </div>

      {/* Grid of separated film role products */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProducts.map((item) => (
          <div
            key={item.id}
            id={`film-role-section-${item.id}`}
            className={`p-5 rounded-2xl border border-slate-200 shadow-sm bg-gradient-to-br ${item.bgClass} relative overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-md`}
          >
            {/* Background Unit Label decoration */}
            <div className="absolute right-4 top-2 text-6xl font-mono font-black text-slate-300/10 select-none pointer-events-none">
              F-{item.id}
            </div>

            <div className="space-y-4">
              
              {/* Header: Title and Pricing Badge */}
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold border ${item.badgeColor}`}>
                    {item.icon}
                    <span>श्रेणी संख्या 0{item.id}</span>
                  </span>
                  <h4 className="text-base font-bold text-slate-900 tracking-tight">
                    {item.role}
                  </h4>
                  <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">{item.engRole}</p>
                </div>

                <div className="text-right">
                  <span className="block text-[9px] uppercase font-bold text-slate-400">ऑनलाइन प्रोडक्ट फ़ीस</span>
                  <span className="text-base font-black text-blue-600 font-mono">
                    ₹{item.fee.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-slate-600 text-xs leading-relaxed text-justify">
                {item.description}
              </p>

              {/* Thumbnail Preview Area with custom trigger */}
              <div className="relative group rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[16/10] shadow-xs">
                <img 
                  src={thumbnails[item.id]} 
                  alt={item.role} 
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-200"
                  referrerPolicy="no-referrer"
                />
                
                {/* File input selector hidden trigger using native nested label */}
                <label
                  className="absolute inset-0 bg-slate-900/75 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-center p-3 cursor-pointer transition-opacity duration-150 text-white w-full h-full border-0"
                >
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleImageUpload(item.id, e)}
                  />
                  <Upload className="w-6 h-6 text-blue-400 mb-1 animate-bounce" />
                  <span className="text-[11px] font-bold uppercase tracking-wider">गैलरी से थंबनेल फोटो बदलें</span>
                  <span className="text-[9px] text-slate-300">अधिकतम: 2MB</span>
                </label>

                <div className="absolute top-2 left-2 bg-slate-900/80 backdrop-blur-xs text-[8px] font-bold text-blue-400 px-1.5 py-0.5 rounded border border-slate-700/50">
                  PRODUCT PORTRAIT
                </div>
              </div>

              {/* Image Preset Selectors & manual upload row */}
              <div className="bg-white p-2.5 rounded-lg border border-slate-100 space-y-2">
                <div className="flex items-center gap-1">
                  <ImageIcon className="w-3 h-3 text-blue-500" />
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">थंबनेल प्रीसेट चयन:</span>
                </div>
                
                <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-thin">
                  {PRESETS[item.id]?.map((preset, pIdx) => {
                    const isSelected = thumbnails[item.id] === preset.url;
                    return (
                      <button
                        key={pIdx}
                        type="button"
                        onClick={() => handleSelectPreset(item.id, preset.url)}
                        className={`px-1.5 py-0.5 rounded text-[9px] font-bold shrink-0 cursor-pointer transition-all ${
                          isSelected 
                            ? "bg-blue-600 text-white border border-blue-500" 
                             : "bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800"
                        }`}
                        title={preset.label}
                      >
                        {preset.label.split(" (")[0]}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-50 text-[9px]">
                  <div>
                    <label
                      className="inline-flex items-center gap-1 px-2 py-1 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded text-slate-500 cursor-pointer transition-colors font-bold text-[9px]"
                    >
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageUpload(item.id, e)}
                      />
                      <Upload className="w-2.5 h-2.5 text-blue-500" />
                      <span>गैलरी फोटो</span>
                    </label>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleResetDefault(item.id)}
                    className="inline-flex items-center gap-1 text-slate-400 hover:text-rose-500 transition-colors font-bold cursor-pointer"
                  >
                    <RefreshCw className="w-2.5 h-2.5" />
                    <span>रीसेट</span>
                  </button>
                </div>
              </div>

              {/* Custom printing name input */}
              <div className="space-y-1">
                <label className="block text-[9px] font-bold uppercase text-slate-400">
                  प्रमाणपत्र पर मुद्रण हेतु को-पार्टनर का नाम:
                </label>
                <input
                  type="text"
                  placeholder="उदा: राम सिंह गौतम"
                  value={names[item.id]}
                  onChange={(e) => setNames(prev => ({ ...prev, [item.id]: e.target.value }))}
                  className="w-full px-2.5 py-1 bg-white border border-slate-200 rounded text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500 font-medium"
                />
              </div>

              {/* Custom training video input and action */}
              <div className="space-y-1">
                <label className="block text-[9px] font-bold uppercase text-slate-400">
                  डाउनलोड योग्य वीडियो ट्यूटोरियल लिंक (YouTube / MP4):
                </label>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    placeholder="उदा: https://www.youtube.com/watch?v=..."
                    value={videoUrls[item.id] || ""}
                    onChange={(e) => handleUpdateVideoUrl(item.id, e.target.value)}
                    className="flex-1 px-2.5 py-1 bg-white border border-slate-200 rounded text-[11px] text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500 font-medium"
                  />
                  {getYouTubeId(videoUrls[item.id] || "") && (
                    <button
                      type="button"
                      onClick={() => handleUseYouTubeThumbnail(item.id, videoUrls[item.id] || "")}
                      className="px-2 py-1 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 rounded text-[9.5px] font-bold transition whitespace-nowrap cursor-pointer"
                      title="इस वीडियो का थंबनेल उपयोग करें"
                    >
                      थंबनेल लें
                    </button>
                  )}
                </div>
              </div>

              {/* Training Video Player / Downloader Area */}
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200/60 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Play className="w-3.5 h-3.5 text-blue-500 fill-blue-500 animate-pulse" />
                    <span className="text-[10px] font-bold text-slate-700 uppercase tracking-wider">वीडियो गाइड और ट्यूटोरियल</span>
                  </div>
                  {videoUrls[item.id] && (
                    <span className="text-[9px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100 uppercase">
                      ONLINE COURSE
                    </span>
                  )}
                </div>

                {/* Expanded Inline Player */}
                {activeVideoPlayer[item.id] && videoUrls[item.id] && (
                  <div className="relative rounded-lg overflow-hidden border border-slate-300 bg-black aspect-video shadow-inner animate-fadeIn">
                    {getYouTubeId(videoUrls[item.id]) ? (
                      <iframe
                        className="w-full h-full"
                        src={`https://www.youtube.com/embed/${getYouTubeId(videoUrls[item.id])}?autoplay=1`}
                        title="YouTube video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    ) : (
                      <video
                        src={videoUrls[item.id]}
                        controls
                        autoPlay
                        className="w-full h-full"
                      />
                    )}
                  </div>
                )}

                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => toggleVideoPlayer(item.id)}
                    className={`flex-1 py-1 px-2 rounded text-[10px] font-bold transition flex items-center justify-center gap-1 cursor-pointer ${
                      activeVideoPlayer[item.id]
                        ? "bg-slate-700 hover:bg-slate-800 text-white"
                        : "bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200"
                    }`}
                  >
                    <Eye className="w-3 h-3" />
                    <span>{activeVideoPlayer[item.id] ? "प्लेयर बंद करें" : "वीडियो गाइड देखें"}</span>
                  </button>

                  {videoUrls[item.id] && (
                    <a
                      href={
                        getYouTubeId(videoUrls[item.id])
                          ? `https://en.savefrom.net/#url=${encodeURIComponent(videoUrls[item.id])}`
                          : videoUrls[item.id]
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-1 px-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded text-[10px] font-bold shadow-xs transition flex items-center justify-center gap-1 text-center"
                    >
                      <Download className="w-3 h-3" />
                      <span>ट्यूटोरियल डाउनलोड</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Warning/Disclaimer sticker */}
              <div className="p-2 bg-amber-50/50 border border-amber-200/40 rounded-lg flex gap-1.5 items-start">
                <ShieldAlert className="w-3 h-3 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-[10px] text-slate-500 leading-normal italic text-justify">
                  <strong>घोषणा:</strong> {item.subNote}
                </p>
              </div>

            </div>

            {/* Action Download Buttons */}
            <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-200/60">
              <button
                type="button"
                onClick={() => handleDownloadTextBrochure(item)}
                className="py-1 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200 rounded text-[10px] font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <FileText className="w-3 h-3 text-slate-400" />
                <span>विवरणिका (.TXT)</span>
              </button>

              <button
                type="button"
                onClick={() => handleDownloadPNGPass(item)}
                className="py-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded text-[10px] font-bold shadow-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3 h-3" />
                <span>प्रमाणपत्र (Card PNG)</span>
              </button>
            </div>

            {/* Success notifications */}
            {notifications[item.id] && (
              <div className="absolute bottom-16 left-3 right-3 bg-emerald-50 border border-emerald-200 p-1.5 rounded-lg flex items-center gap-1 text-[9px] text-emerald-800 animate-fadeIn z-10">
                <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" />
                <span>{notifications[item.id]}</span>
              </div>
            )}

          </div>
        ))}

        {filteredProducts.length === 0 && (
          <div className="col-span-1 md:col-span-2 py-12 text-center text-slate-400 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
            आपकी खोज "{searchQuery}" के लिए कोई फ़िल्म उत्पाद नहीं मिला।
          </div>
        )}
      </div>

    </div>
  );
}
