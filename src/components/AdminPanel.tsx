/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { 
  Settings, 
  Users, 
  Megaphone, 
  Edit3, 
  Trash2, 
  Check, 
  Save, 
  Plus, 
  AlertCircle, 
  Database,
  RefreshCw,
  PhoneCall,
  UserCheck,
  Cloud,
  Copy,
  Lock,
  Unlock,
  Wifi,
  CheckCircle2,
  CreditCard
} from "lucide-react";

export default function AdminPanel() {
  const { 
    viewMode, 
    filmRoles, 
    updateFilmRoles, 
    investorLvl1, 
    updateInvestorLvl1, 
    teamSalesLvl2, 
    updateTeamSalesLvl2, 
    specialInvestorLvl3, 
    updateSpecialInvestorLvl3, 
    monthlyHonorariumLvl, 
    updateMonthlyHonorariumLvl, 
    inquiries, 
    resolveInquiry, 
    deleteInquiry, 
    broadcastMessage, 
    setBroadcastMessage,
    resetToDefault,
    dbStatus,
    dbErrorMsg,
    testSupabaseConnection,
    saveCustomSupabaseConfig,
    clearCustomSupabaseConfig,
    reloadSupabaseData,
    payments = [],
    deletePayment
  } = useApp();

  const [activeTab, setActiveTab] = useState<"roles" | "investor1" | "special3" | "honorarium" | "inquiries" | "payments" | "broadcast" | "supabase">("roles");
  const [successMsg, setSuccessMsg] = useState("");

  // Supabase dynamic config states
  const [customUrl, setCustomUrl] = useState(() => localStorage.getItem("vp_custom_supabase_url") || "https://rltxkipjqikycyrkbffh.supabase.co");
  const [customKey, setCustomKey] = useState(() => localStorage.getItem("vp_custom_supabase_key") || "sb_publishable_kvEzZxbRMgP-ciG3rX80KA_69j6SlIz");
  const [showKey, setShowKey] = useState(false);
  const [testResult, setTestResult] = useState<{ success?: boolean; message?: string }>({});
  const [isTesting, setIsTesting] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);

  // Edit states
  const [editedRoles, setEditedRoles] = useState([...filmRoles]);
  const [editedInvestorLvl1, setEditedInvestorLvl1] = useState([...investorLvl1]);
  const [editedSpecialInvestorLvl3, setEditedSpecialInvestorLvl3] = useState([...specialInvestorLvl3]);
  const [editedHonorarium, setEditedHonorarium] = useState([...monthlyHonorariumLvl]);

  // Broadcast Message State
  const [announcementText, setAnnouncementText] = useState(broadcastMessage);

  const showNotification = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => {
      setSuccessMsg("");
    }, 3000);
  };

  // Sync edit state with AppContext changes if admin resets defaults
  const handleSyncWithContext = () => {
    setEditedRoles([...filmRoles]);
    setEditedInvestorLvl1([...investorLvl1]);
    setEditedSpecialInvestorLvl3([...specialInvestorLvl3]);
    setEditedHonorarium([...monthlyHonorariumLvl]);
    showNotification("डेटा रीफ्रेश किया गया!");
  };

  // Handle Role changes
  const handleRoleChange = (id: string, field: "role" | "fee", value: any) => {
    setEditedRoles(prev => prev.map(r => r.id === id ? { ...r, [field]: value } : r));
  };

  const handleSaveRoles = () => {
    updateFilmRoles(editedRoles);
    showNotification("फ़िल्म प्रशिक्षण शुल्क तालिका सफलतापूर्वक सहेजी गई!");
  };

  // Handle Investor Table 1 changes
  const handleInvestorLvl1Change = (id: string, field: "level" | "initialCommission" | "deductionRate", value: any) => {
    setEditedInvestorLvl1(prev => prev.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const handleSaveInvestorLvl1 = () => {
    updateInvestorLvl1(editedInvestorLvl1);
    showNotification("इनवेस्टर तालिका-1 कमीशन डेटा सफलतापूर्वक सहेजा गया!");
  };

  // Handle Special Investor Table 3 changes
  const handleSpecialInvestorLvl3Change = (id: string, field: "level" | "sqftRate" | "plotLimit" | "commissionOrBonus", value: any) => {
    setEditedSpecialInvestorLvl3(prev => prev.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const handleSaveSpecialInvestorLvl3 = () => {
    updateSpecialInvestorLvl3(editedSpecialInvestorLvl3);
    showNotification("विशेष इनवेस्टर तालिका-3 डेटा सफलतापूर्वक सहेजा गया!");
  };

  // Handle Monthly Honorarium changes
  const handleHonorariumChange = (id: string, field: "points" | "department" | "honorarium", value: any) => {
    setEditedHonorarium(prev => prev.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const handleSaveHonorarium = () => {
    updateMonthlyHonorariumLvl(editedHonorarium);
    showNotification("मासिक मानदेय (अंक आधारित) डेटा सफलतापूर्वक सहेजा गया!");
  };

  // Handle Broadcast Submission
  const handleUpdateBroadcast = () => {
    setBroadcastMessage(announcementText);
    showNotification("नया घोषणा पत्र (Broadcast Message) लागू कर दिया गया!");
  };

  const handleClearBroadcast = () => {
    setAnnouncementText("");
    setBroadcastMessage("");
    showNotification("घोषणा पत्र हटा दिया गया!");
  };

  const handleResetToDefaultsAll = () => {
    if (window.confirm("क्या आप पूरी विलेख सामग्री को रीसेट करके मूल दरों पर वापस लाना चाहते हैं?")) {
      resetToDefault();
      setTimeout(() => {
        handleSyncWithContext();
      }, 200);
    }
  };

  const handleTestConnection = async () => {
    setIsTesting(true);
    setTestResult({});
    try {
      const res = await testSupabaseConnection(customUrl, customKey);
      setTestResult(res);
    } catch (err: any) {
      setTestResult({ success: false, message: err?.message || "परीक्षण विफल रहा।" });
    } finally {
      setIsTesting(false);
    }
  };

  const handleSaveConfig = () => {
    saveCustomSupabaseConfig(customUrl, customKey);
    showNotification("सुपरबेस क्लाउड सिंक सेटिंग्स सफलतापूर्वक सहेज ली गई हैं!");
  };

  const handleClearConfig = () => {
    if (window.confirm("क्या आप कस्टमाइज़्ड सुपरबेस कनेक्शन सेटिंग्स हटाना चाहते हैं?")) {
      clearCustomSupabaseConfig();
      setCustomUrl("https://rltxkipjqikycyrkbffh.supabase.co");
      setCustomKey("");
      setTestResult({});
      showNotification("सुपरबेस सेटिंग्स हटा दी गई हैं।");
    }
  };

  const handleCopySql = () => {
    const sql = `
-- Drop existing tables if they exist (clean setup)
DROP TABLE IF EXISTS vp_admin_settings CASCADE;
DROP TABLE IF EXISTS vp_saved_plans CASCADE;
DROP TABLE IF EXISTS vp_user_inquiries CASCADE;
DROP TABLE IF EXISTS vp_monthly_honorarium_lvl CASCADE;
DROP TABLE IF EXISTS vp_special_investor_lvl3 CASCADE;
DROP TABLE IF EXISTS vp_team_sales_lvl2 CASCADE;
DROP TABLE IF EXISTS vp_investor_lvl1 CASCADE;
DROP TABLE IF EXISTS vp_film_roles CASCADE;

-- 1. Film Roles
CREATE TABLE vp_film_roles (
  id TEXT PRIMARY KEY,
  role TEXT NOT NULL,
  fee INTEGER NOT NULL
);

-- 2. Investor Table 1
CREATE TABLE vp_investor_lvl1 (
  id TEXT PRIMARY KEY,
  level TEXT NOT NULL,
  "plotLimit" TEXT NOT NULL,
  "initialCommission" TEXT NOT NULL,
  "dailyDeduction" TEXT NOT NULL,
  "minThreshold" TEXT NOT NULL
);

-- 3. Team Sales Table 2
CREATE TABLE vp_team_sales_lvl2 (
  id TEXT PRIMARY KEY,
  level TEXT NOT NULL,
  "plotLimit" TEXT NOT NULL,
  "commissionOrBonus" TEXT NOT NULL
);

-- 4. Special Investor Table 3
CREATE TABLE vp_special_investor_lvl3 (
  id TEXT PRIMARY KEY,
  level TEXT NOT NULL,
  "sqftRate" INTEGER NOT NULL,
  "plotLimit" TEXT NOT NULL,
  "commissionOrBonus" TEXT NOT NULL
);

-- 5. Monthly Honorarium Level
CREATE TABLE vp_monthly_honorarium_lvl (
  id TEXT PRIMARY KEY,
  points INTEGER NOT NULL,
  department TEXT NOT NULL,
  honorarium INTEGER NOT NULL
);

-- 6. User Inquiries
CREATE TABLE vp_user_inquiries (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  "interestType" TEXT NOT NULL,
  details TEXT NOT NULL,
  "createdAt" TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  "adminNotes" TEXT,
  "isResolved" BOOLEAN DEFAULT false
);

-- 7. Saved Simulation Plans
CREATE TABLE vp_saved_plans (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  type TEXT NOT NULL,
  summary TEXT NOT NULL,
  "createdAt" TEXT NOT NULL,
  "calcParams" JSONB NOT NULL
);

-- 8. Admin Settings
CREATE TABLE vp_admin_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

-- Seed Initial Data
INSERT INTO vp_film_roles (id, role, fee) VALUES
('1', 'स्पॉट बॉय', 5000),
('2', 'फोटोग्राफी/वीडियोग्राफी', 10000),
('3', 'कहानीकार', 20000),
('4', 'आर्टिस्ट', 30000),
('5', 'प्रोडक्शन सुपरवाइजर', 40000),
('6', 'प्रोडक्शन मैनेजर', 50000),
('7', 'डायरेक्टर', 60000),
('8', 'निर्माता', 70000);

-- Enable Row Level Security (RLS)
ALTER TABLE vp_film_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE vp_investor_lvl1 ENABLE ROW LEVEL SECURITY;
ALTER TABLE vp_team_sales_lvl2 ENABLE ROW LEVEL SECURITY;
ALTER TABLE vp_special_investor_lvl3 ENABLE ROW LEVEL SECURITY;
ALTER TABLE vp_monthly_honorarium_lvl ENABLE ROW LEVEL SECURITY;
ALTER TABLE vp_user_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE vp_saved_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE vp_admin_settings ENABLE ROW LEVEL SECURITY;

-- Allow anonymous read and write operations for easy demo testing
CREATE POLICY "Allow public read for vp_film_roles" ON vp_film_roles FOR SELECT USING (true);
CREATE POLICY "Allow public insert for vp_film_roles" ON vp_film_roles FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update for vp_film_roles" ON vp_film_roles FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Allow public delete for vp_film_roles" ON vp_film_roles FOR DELETE USING (true);

CREATE POLICY "Allow public read for vp_investor_lvl1" ON vp_investor_lvl1 FOR SELECT USING (true);
CREATE POLICY "Allow public insert for vp_investor_lvl1" ON vp_investor_lvl1 FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update for vp_investor_lvl1" ON vp_investor_lvl1 FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Allow public delete for vp_investor_lvl1" ON vp_investor_lvl1 FOR DELETE USING (true);

CREATE POLICY "Allow public read for vp_team_sales_lvl2" ON vp_team_sales_lvl2 FOR SELECT USING (true);
CREATE POLICY "Allow public insert for vp_team_sales_lvl2" ON vp_team_sales_lvl2 FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update for vp_team_sales_lvl2" ON vp_team_sales_lvl2 FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Allow public delete for vp_team_sales_lvl2" ON vp_team_sales_lvl2 FOR DELETE USING (true);

CREATE POLICY "Allow public read for vp_special_investor_lvl3" ON vp_special_investor_lvl3 FOR SELECT USING (true);
CREATE POLICY "Allow public insert for vp_special_investor_lvl3" ON vp_special_investor_lvl3 FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update for vp_special_investor_lvl3" ON vp_special_investor_lvl3 FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Allow public delete for vp_special_investor_lvl3" ON vp_special_investor_lvl3 FOR DELETE USING (true);

CREATE POLICY "Allow public read for vp_monthly_honorarium_lvl" ON vp_monthly_honorarium_lvl FOR SELECT USING (true);
CREATE POLICY "Allow public insert for vp_monthly_honorarium_lvl" ON vp_monthly_honorarium_lvl FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update for vp_monthly_honorarium_lvl" ON vp_monthly_honorarium_lvl FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Allow public delete for vp_monthly_honorarium_lvl" ON vp_monthly_honorarium_lvl FOR DELETE USING (true);

CREATE POLICY "Allow public read for vp_user_inquiries" ON vp_user_inquiries FOR SELECT USING (true);
CREATE POLICY "Allow public insert for vp_user_inquiries" ON vp_user_inquiries FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update for vp_user_inquiries" ON vp_user_inquiries FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Allow public delete for vp_user_inquiries" ON vp_user_inquiries FOR DELETE USING (true);

CREATE POLICY "Allow public read for vp_saved_plans" ON vp_saved_plans FOR SELECT USING (true);
CREATE POLICY "Allow public insert for vp_saved_plans" ON vp_saved_plans FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update for vp_saved_plans" ON vp_saved_plans FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Allow public delete for vp_saved_plans" ON vp_saved_plans FOR DELETE USING (true);

CREATE POLICY "Allow public read for vp_admin_settings" ON vp_admin_settings FOR SELECT USING (true);
CREATE POLICY "Allow public insert for vp_admin_settings" ON vp_admin_settings FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update for vp_admin_settings" ON vp_admin_settings FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Allow public delete for vp_admin_settings" ON vp_admin_settings FOR DELETE USING (true);
    `;
    navigator.clipboard.writeText(sql.trim());
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2000);
  };

  if (viewMode !== "admin") {
    return null; // Admin panel is strictly hidden if viewMode is "user"
  }

  return (
    <section id="section-admin-panel" className="bg-slate-900 border-t-8 border-rose-600 text-slate-100 py-16 px-6 relative overflow-hidden animate-fadeIn">
      {/* Background abstract art */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto">
        
        {/* Top Header Controls */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-rose-600 text-white rounded-xl">
              <Settings className="w-6 h-6 animate-spin-slow" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase tracking-wider font-bold text-rose-500 bg-rose-500/10 px-2.5 py-0.5 rounded-full">विज्ञ पौरुष प्रबंधन</span>
                <span className="text-[10px] bg-amber-500/10 text-amber-500 font-mono font-bold px-2 py-0.5 rounded border border-amber-500/20">ADMIN ONLY</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-white tracking-tight mt-1">
                प्रशासकीय नियंत्रण केंद्र (Admin Command Center)
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleSyncWithContext}
              className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
              title="रीलोकल डेटा रीफ्रेश करें"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>डेटा रीफ्रेश</span>
            </button>
            <button
              onClick={handleResetToDefaultsAll}
              className="px-3.5 py-1.5 bg-rose-950/50 hover:bg-rose-900/60 border border-rose-500/30 text-rose-300 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
            >
              <Database className="w-3.5 h-3.5" />
              <span>मूल विलेख पुनर्स्थापित करें</span>
            </button>
          </div>
        </div>

        {/* Success message banner */}
        {successMsg && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-2.5 animate-bounce">
            <Check className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Outer Command layout: Sidebar Tabs and Main Work Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* TABS SIDEBAR (3 COLS) */}
          <div className="lg:col-span-3 space-y-2">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 px-2">दस्तावेज़ मान संपादन (Values Editor)</p>
            
            <button
              onClick={() => setActiveTab("roles")}
              className={`w-full py-2.5 px-4 text-left rounded-xl text-xs font-bold tracking-wide transition cursor-pointer flex items-center gap-2.5 ${
                activeTab === "roles" ? "bg-rose-600 text-white" : "bg-slate-950 text-slate-400 hover:bg-slate-850 hover:text-slate-200"
              }`}
            >
              <Edit3 className="w-4 h-4" />
              <span>फ़िल्म कोर्सेज फ़ीस</span>
            </button>

            <button
              onClick={() => setActiveTab("investor1")}
              className={`w-full py-2.5 px-4 text-left rounded-xl text-xs font-bold tracking-wide transition cursor-pointer flex items-center gap-2.5 ${
                activeTab === "investor1" ? "bg-rose-600 text-white" : "bg-slate-950 text-slate-400 hover:bg-slate-850 hover:text-slate-200"
              }`}
            >
              <Database className="w-4 h-4" />
              <span>इनवेस्टर तालिका-1</span>
            </button>

            <button
              onClick={() => setActiveTab("special3")}
              className={`w-full py-2.5 px-4 text-left rounded-xl text-xs font-bold tracking-wide transition cursor-pointer flex items-center gap-2.5 ${
                activeTab === "special3" ? "bg-rose-600 text-white" : "bg-slate-950 text-slate-400 hover:bg-slate-850 hover:text-slate-200"
              }`}
            >
              <Database className="w-4 h-4" />
              <span>विशेष इनवेस्टर तालिका-3</span>
            </button>

            <button
              onClick={() => setActiveTab("honorarium")}
              className={`w-full py-2.5 px-4 text-left rounded-xl text-xs font-bold tracking-wide transition cursor-pointer flex items-center gap-2.5 ${
                activeTab === "honorarium" ? "bg-rose-600 text-white" : "bg-slate-950 text-slate-400 hover:bg-slate-850 hover:text-slate-200"
              }`}
            >
              <Database className="w-4 h-4" />
              <span>अंक आधारित मानदेय</span>
            </button>

            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-6 mb-2 px-2">उपयोगकर्ता इंटरैक्शन (User Actions)</p>

            <button
              onClick={() => setActiveTab("inquiries")}
              className={`w-full py-2.5 px-4 text-left rounded-xl text-xs font-bold tracking-wide transition cursor-pointer flex items-center justify-between ${
                activeTab === "inquiries" ? "bg-rose-600 text-white" : "bg-slate-950 text-slate-400 hover:bg-slate-850 hover:text-slate-200"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Users className="w-4 h-4" />
                <span>प्राप्त पूछताछ (Inquiries)</span>
              </div>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                inquiries.filter(i => !i.isResolved).length > 0 
                  ? "bg-amber-500 text-slate-950 font-bold" 
                  : "bg-slate-800 text-slate-400"
              }`}>
                {inquiries.filter(i => !i.isResolved).length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("payments")}
              className={`w-full py-2.5 px-4 text-left rounded-xl text-xs font-bold tracking-wide transition cursor-pointer flex items-center justify-between ${
                activeTab === "payments" ? "bg-rose-600 text-white" : "bg-slate-950 text-slate-400 hover:bg-slate-850 hover:text-slate-200"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <CreditCard className="w-4 h-4" />
                <span>प्राप्त भुगतान (Payments)</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">
                {payments.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("broadcast")}
              className={`w-full py-2.5 px-4 text-left rounded-xl text-xs font-bold tracking-wide transition cursor-pointer flex items-center gap-2.5 ${
                activeTab === "broadcast" ? "bg-rose-600 text-white" : "bg-slate-950 text-slate-400 hover:bg-slate-850 hover:text-slate-200"
              }`}
            >
              <Megaphone className="w-4 h-4" />
              <span>घोषणा पत्र (Broadcast)</span>
            </button>

            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-6 mb-2 px-2">क्लाउड सिंक (Cloud Storage)</p>

            <button
              onClick={() => setActiveTab("supabase")}
              className={`w-full py-2.5 px-4 text-left rounded-xl text-xs font-bold tracking-wide transition cursor-pointer flex items-center justify-between ${
                activeTab === "supabase" ? "bg-amber-500 text-slate-950" : "bg-slate-950 text-slate-400 hover:bg-slate-850 hover:text-slate-200"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Cloud className="w-4 h-4" />
                <span>⚡ सुपरबेस सिंक (Supabase)</span>
              </div>
              <span className={`w-2 h-2 rounded-full ${
                dbStatus === "connected" 
                  ? "bg-emerald-500 animate-pulse" 
                  : dbStatus === "connecting" 
                  ? "bg-amber-500 animate-pulse" 
                  : "bg-rose-500"
              }`} />
            </button>
          </div>

          {/* MAIN EDITING STAGE (9 COLS) */}
          <div className="lg:col-span-9 bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-xl min-h-[450px]">
            
            {/* TAB: FILM ROLES FEE EDITOR */}
            {activeTab === "roles" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold uppercase text-white tracking-wider flex items-center gap-2">
                    <Edit3 className="w-4 h-4 text-rose-500" />
                    <span>फ़िल्म प्रशिक्षण भूमिका शुल्क संपादन (Table 4.1)</span>
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-1">
                    यहाँ आप विभिन्न फ़िल्म भूमिकाओं और उनके प्रशिक्षण शुल्क दरों को बदल सकते हैं। यह परिवर्तन तुरंत सिमुलेटर और मूल तालिकाओं में प्रतिबिंबित होगा।
                  </p>
                </div>

                <div className="space-y-3">
                  {editedRoles.map((role) => (
                    <div key={role.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-stretch md:items-center gap-4">
                      <div className="flex-1">
                        <label className="block text-[10px] text-slate-500 uppercase font-mono font-bold mb-1">भूमिका नाम (Role Name)</label>
                        <input
                          type="text"
                          value={role.role}
                          onChange={(e) => handleRoleChange(role.id, "role", e.target.value)}
                          className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded text-xs font-semibold text-slate-200 focus:outline-none focus:ring-1 focus:ring-rose-500"
                        />
                      </div>
                      <div className="w-full md:w-52">
                        <label className="block text-[10px] text-slate-500 uppercase font-mono font-bold mb-1">प्रशिक्षण शुल्क (Fee ₹)</label>
                        <input
                          type="number"
                          value={role.fee}
                          onChange={(e) => handleRoleChange(role.id, "fee", parseInt(e.target.value) || 0)}
                          className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded font-mono text-xs font-bold text-rose-400 focus:outline-none focus:ring-1 focus:ring-rose-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-slate-800 flex justify-end">
                  <button
                    onClick={handleSaveRoles}
                    className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow"
                  >
                    <Save className="w-4 h-4 text-white" />
                    <span>कोर्सेज फ़ीस के बदलाव सहेजें</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB: INVESTOR LEVEL 1 EDITOR */}
            {activeTab === "investor1" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold uppercase text-white tracking-wider flex items-center gap-2">
                    <Database className="w-4 h-4 text-rose-500" />
                    <span>इनवेस्टर श्रेणी व कटौती दर संपादन (Table 1)</span>
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-1">
                    तालिका 1 के विभिन्न इनवेस्टर स्तर, प्रारंभिक विलेख कमीशन प्रतिशत और दैनिक कटौती प्रतिशत दरों को संपादित करें।
                  </p>
                </div>

                <div className="space-y-3">
                  {editedInvestorLvl1.map((item) => (
                    <div key={item.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-stretch md:items-center gap-4">
                      <div className="flex-1">
                        <label className="block text-[10px] text-slate-500 uppercase font-mono font-bold mb-1">स्तर / विवरण (Level Description)</label>
                        <input
                          type="text"
                          value={item.level}
                          onChange={(e) => handleInvestorLvl1Change(item.id, "level", e.target.value)}
                          className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded text-xs font-semibold text-slate-200 focus:outline-none"
                        />
                      </div>
                      <div className="w-full md:w-36">
                        <label className="block text-[10px] text-slate-500 uppercase font-mono font-bold mb-1">प्रारंभिक कमीशन (Commission %)</label>
                        <input
                          type="text"
                          value={item.initialCommission}
                          onChange={(e) => handleInvestorLvl1Change(item.id, "initialCommission", e.target.value)}
                          className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded text-xs text-slate-300 font-mono font-bold focus:outline-none"
                        />
                      </div>
                      <div className="w-full md:w-32">
                        <label className="block text-[10px] text-slate-500 uppercase font-mono font-bold mb-1">कटौती दर (Deduction Rate %)</label>
                        <input
                          type="number"
                          step="0.01"
                          value={item.deductionRate}
                          onChange={(e) => handleInvestorLvl1Change(item.id, "deductionRate", parseFloat(e.target.value) || 0)}
                          className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded text-xs font-mono text-rose-400 font-bold focus:outline-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-slate-800 flex justify-end">
                  <button
                    onClick={handleSaveInvestorLvl1}
                    className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <Save className="w-4 h-4 text-white" />
                    <span>इनवेस्टर श्रेणी तालिका बदलाव सहेजें</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB: SPECIAL INVESTOR LEVEL 3 EDITOR */}
            {activeTab === "special3" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold uppercase text-white tracking-wider flex items-center gap-2">
                    <Database className="w-4 h-4 text-rose-500" />
                    <span>विशेष इनवेस्टर श्रेणी व दर संपादन (Table 3)</span>
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-1">
                    तालिका 3 के विशेष इनवेस्टर दर प्रति वर्गफुट, सीमा नियम और कमीशन दर को यहाँ व्यवस्थित करें।
                  </p>
                </div>

                <div className="space-y-3">
                  {editedSpecialInvestorLvl3.map((item) => (
                    <div key={item.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-stretch md:items-center gap-3">
                      <div className="flex-1">
                        <label className="block text-[10px] text-slate-500 uppercase font-bold mb-1">स्तर विवरण</label>
                        <input
                          type="text"
                          value={item.level}
                          onChange={(e) => handleSpecialInvestorLvl3Change(item.id, "level", e.target.value)}
                          className="w-full px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded text-xs text-slate-200 font-bold focus:outline-none"
                        />
                      </div>
                      <div className="w-full md:w-32">
                        <label className="block text-[10px] text-slate-500 uppercase font-bold mb-1">दर ₹ / वर्गफुट</label>
                        <input
                          type="number"
                          value={item.sqftRate}
                          onChange={(e) => handleSpecialInvestorLvl3Change(item.id, "sqftRate", parseInt(e.target.value) || 0)}
                          className="w-full px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded text-xs font-mono text-emerald-400 font-bold focus:outline-none"
                        />
                      </div>
                      <div className="w-full md:w-36">
                        <label className="block text-[10px] text-slate-500 uppercase font-bold mb-1">प्लॉट सीमा</label>
                        <input
                          type="text"
                          value={item.plotLimit}
                          onChange={(e) => handleSpecialInvestorLvl3Change(item.id, "plotLimit", e.target.value)}
                          className="w-full px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded text-xs text-slate-300 focus:outline-none"
                        />
                      </div>
                      <div className="w-full md:w-40">
                        <label className="block text-[10px] text-slate-500 uppercase font-bold mb-1">कमीशन / बोनस</label>
                        <input
                          type="text"
                          value={item.commissionOrBonus}
                          onChange={(e) => handleSpecialInvestorLvl3Change(item.id, "commissionOrBonus", e.target.value)}
                          className="w-full px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded text-xs text-amber-400 font-bold focus:outline-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-slate-800 flex justify-end">
                  <button
                    onClick={handleSaveSpecialInvestorLvl3}
                    className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <Save className="w-4 h-4 text-white" />
                    <span>विशेष इनवेस्टर तालिका बदलाव सहेजें</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB: MONTHLY HONORARIUM EDITOR */}
            {activeTab === "honorarium" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold uppercase text-white tracking-wider flex items-center gap-2">
                    <Database className="w-4 h-4 text-rose-500" />
                    <span>अंक आधारित मासिक मानदेय संपादन (Table 7)</span>
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-1">
                    विभिन्न संचित अंक सीमा, संबंधित कार्य/विभाग नाम और देय मासिक मानदेय राशि में संपादन करें।
                  </p>
                </div>

                <div className="space-y-3">
                  {editedHonorarium.map((item) => (
                    <div key={item.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-stretch md:items-center gap-4">
                      <div className="w-full md:w-44">
                        <label className="block text-[10px] text-slate-500 uppercase font-bold mb-1">आवश्यक अंक (Points)</label>
                        <input
                          type="number"
                          value={item.points}
                          onChange={(e) => handleHonorariumChange(item.id, "points", parseInt(e.target.value) || 0)}
                          className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded font-mono text-xs text-amber-500 font-bold focus:outline-none"
                        />
                      </div>
                      <div className="flex-1">
                        <label className="block text-[10px] text-slate-500 uppercase font-bold mb-1">विभाग नाम (Department)</label>
                        <input
                          type="text"
                          value={item.department}
                          onChange={(e) => handleHonorariumChange(item.id, "department", e.target.value)}
                          className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded text-xs text-slate-200 font-semibold focus:outline-none"
                        />
                      </div>
                      <div className="w-full md:w-44">
                        <label className="block text-[10px] text-slate-500 uppercase font-bold mb-1">मासिक मानदेय (₹)</label>
                        <input
                          type="number"
                          value={item.honorarium}
                          onChange={(e) => handleHonorariumChange(item.id, "honorarium", parseInt(e.target.value) || 0)}
                          className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded font-mono text-xs text-emerald-400 font-bold focus:outline-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-slate-800 flex justify-end">
                  <button
                    onClick={handleSaveHonorarium}
                    className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <Save className="w-4 h-4 text-white" />
                    <span>मासिक मानदेय श्रेणी सहेजें</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB: INQUIRIES VIEW */}
            {activeTab === "inquiries" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold uppercase text-white tracking-wider flex items-center gap-2">
                    <Users className="w-4 h-4 text-rose-500" />
                    <span>प्राप्त उपयोगकर्ता पूछताछ (Inquiries Register)</span>
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-1">
                    यूज़र पैनल से सहभागियों द्वारा सीधे भेजे गए संदेश और सवाल यहाँ लाइव प्रदर्शित होते हैं। आप इनसे मोबाइल द्वारा सीधे संपर्क कर सकते हैं।
                  </p>
                </div>

                {inquiries.length === 0 ? (
                  <div className="text-center py-16 px-4 border border-dashed border-slate-800 rounded-2xl">
                    <PhoneCall className="w-10 h-10 text-slate-700 mx-auto mb-3" />
                    <p className="text-sm text-slate-400 font-bold">कोई भी पूछताछ पंजीकृत नहीं है।</p>
                    <p className="text-xs text-slate-500 mt-1">सहभागियों द्वारा "मेरा डैशबोर्ड" पूछताछ फॉर्म का उपयोग करने पर संदेश यहाँ जुड़ेंगे।</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {inquiries.map((inq) => (
                      <div 
                        key={inq.id} 
                        className={`p-5 rounded-2xl border transition ${
                          inq.isResolved 
                            ? "bg-slate-900/40 border-slate-850/60 opacity-60" 
                            : "bg-slate-900 border-slate-800 hover:border-slate-700"
                        }`}
                      >
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 mb-3 border-b border-slate-850 pb-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="text-sm font-bold text-white">{inq.name}</h4>
                              <span className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded ${
                                inq.interestType === "role" 
                                  ? "bg-cyan-500/10 text-cyan-400" 
                                  : inq.interestType === "investor" 
                                  ? "bg-rose-500/10 text-rose-400" 
                                  : "bg-amber-500/10 text-amber-400"
                              }`}>
                                {inq.interestType === "general" ? "सामान्य" : inq.interestType === "role" ? "कोर्स/रोल" : inq.interestType === "investor" ? "इनवेस्टर-1" : "विशेष इनवेस्टर"}
                              </span>
                            </div>
                            <p className="text-[11px] text-emerald-400 font-mono mt-0.5 flex items-center gap-1">
                              <PhoneCall className="w-3.5 h-3.5" />
                              <a href={`tel:${inq.phone}`} className="hover:underline font-bold text-emerald-400">{inq.phone}</a>
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="text-[10px] text-slate-500 font-mono">{inq.submittedAt}</span>
                            {inq.isResolved && (
                              <span className="text-[9px] font-bold bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded-full flex items-center gap-1 border border-emerald-500/20">
                                <UserCheck className="w-3 h-3" />
                                <span>सम्पर्कित (Resolved)</span>
                              </span>
                            )}
                          </div>
                        </div>

                        <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-3 rounded-lg border border-slate-900">{inq.details}</p>

                        <div className="flex justify-end gap-2 mt-4 pt-1">
                          {!inq.isResolved && (
                            <button
                              onClick={() => resolveInquiry(inq.id)}
                              className="px-3 py-1 bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-500/30 text-emerald-400 rounded-lg text-[10px] font-bold flex items-center gap-1 transition cursor-pointer"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>मार्क संपर्कित (Resolve)</span>
                            </button>
                          )}
                          <button
                            onClick={() => deleteInquiry(inq.id)}
                            className="px-3 py-1 bg-slate-950 hover:bg-rose-950/40 border border-slate-800 hover:border-rose-500/30 text-slate-500 hover:text-rose-400 rounded-lg text-[10px] font-bold flex items-center gap-1 transition cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>हटाएं (Delete)</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB: PAYMENTS REGISTER VIEW */}
            {activeTab === "payments" && (
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <h3 className="text-sm font-bold uppercase text-white tracking-wider flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-rose-500 animate-pulse" />
                      <span>सुरक्षित भुगतान रसीदें (Payments Ledger)</span>
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-1">
                      रेज़रपे गेटवे के माध्यम से प्राप्त सभी लाइव और टेस्ट भुगतान रसीदें यहाँ लाइव संग्रहीत होती हैं।
                    </p>
                  </div>
                  
                  {/* COMPACT REVENUE WIDGET */}
                  <div className="px-4 py-2.5 bg-rose-500/10 border border-rose-500/20 rounded-xl flex flex-col shrink-0 min-w-[140px]">
                    <span className="text-[9px] uppercase font-bold text-rose-400 tracking-wider">कुल प्राप्त बुकिंग राशि</span>
                    <span className="text-lg font-mono font-black text-white mt-0.5">
                      ₹{payments.reduce((acc: number, item: any) => acc + (Number(item.amount) || 0), 0).toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                {payments.length === 0 ? (
                  <div className="text-center py-20 px-4 border border-dashed border-slate-800 rounded-2xl">
                    <CreditCard className="w-12 h-12 text-slate-800 mx-auto mb-3" />
                    <p className="text-sm text-slate-400 font-bold">कोई भी सुरक्षित भुगतान रasiद नहीं मिली।</p>
                    <p className="text-xs text-slate-500 mt-1.5">
                      यूज़र डैशबोर्ड के "रेज़रपे सुरक्षित भुगतान गेटवे" फ़ॉर्म का उपयोग कर जब यूज़र्स बुकिंग शुल्क जमा करेंगे, तब वे यहाँ रीयल-टाइम में दिखाई देंगे।
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {payments.map((pay: any) => (
                      <div 
                        key={pay.id} 
                        className="p-5 rounded-2xl border border-slate-800 bg-slate-900 hover:border-slate-750 transition duration-150"
                      >
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 mb-3 border-b border-slate-850 pb-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="text-sm font-bold text-white">{pay.payerName}</h4>
                              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20 font-bold">
                                ₹{pay.amount.toLocaleString("en-IN")}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-400 mt-1">
                              उद्देश्य (Purpose): <strong className="text-slate-200 font-medium">{pay.purpose}</strong>
                            </p>
                          </div>

                          <div className="flex items-center gap-2 text-right">
                            <span className="text-[10px] text-slate-500 font-mono">{pay.createdAt}</span>
                            <span className="text-[9px] font-bold bg-emerald-500/15 text-emerald-400 px-2.5 py-0.5 rounded-full border border-emerald-500/25">
                              SUCCESS
                            </span>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-950 p-3 rounded-lg border border-slate-900 text-xs">
                          <div>
                            <span className="block text-[9px] text-slate-500 uppercase font-bold mb-0.5">सम्पर्क मोबाइल (Mobile)</span>
                            <a href={`tel:${pay.payerPhone}`} className="text-emerald-400 font-mono font-semibold hover:underline">{pay.payerPhone}</a>
                          </div>
                          <div>
                            <span className="block text-[9px] text-slate-500 uppercase font-bold mb-0.5">ईमेल (Email Address)</span>
                            <span className="text-slate-300 font-mono select-all">{pay.payerEmail}</span>
                          </div>
                          <div>
                            <span className="block text-[9px] text-slate-500 uppercase font-bold mb-0.5">रेज़रपे ट्रांजेक्शन ID (Razorpay ID)</span>
                            <span className="text-amber-400 font-mono font-bold select-all">{pay.paymentId}</span>
                          </div>
                        </div>

                        <div className="flex justify-end gap-2 mt-4 pt-1">
                          <button
                            type="button"
                            onClick={async () => {
                              if (window.confirm(`क्या आप वाकई ${pay.payerName} के ₹${pay.amount} वाले भुगतान रिकॉर्ड को हटाना चाहते हैं?`)) {
                                if (deletePayment) {
                                  await deletePayment(pay.id);
                                }
                              }
                            }}
                            className="px-3 py-1 bg-slate-950 hover:bg-rose-950/40 border border-slate-800 hover:border-rose-500/30 text-slate-500 hover:text-rose-400 rounded-lg text-[10px] font-bold flex items-center gap-1 transition cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>हटाएं (Delete Record)</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB: BROADCAST MESSAGES */}
            {activeTab === "broadcast" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold uppercase text-white tracking-wider flex items-center gap-2">
                    <Megaphone className="w-4 h-4 text-rose-500" />
                    <span>साइट-व्यापी घोषणा पत्र (Broadcast announcement)</span>
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-1">
                    यहाँ से लिखी गई घोषणा सम्पूर्ण पोर्टल के शीर्ष भाग (Top Header Alert Marquee) पर लाल / एम्बर अलर्ट बार के रूप में लाइव दिखाई देगी। सहभागियों को तुरंत महत्वपूर्ण अपडेट देने हेतु उपयोगी।
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                  <div>
                    <label className="block text-[10px] text-slate-400 uppercase font-bold mb-1.5">घोषणा संदेश (Announcement message in Hindi/English):</label>
                    <textarea
                      rows={4}
                      placeholder="उदा: अत्यंत आवश्यक सूचना: विशेष इनवेस्टर तालिका-3 दरों में परिवर्तन दिनांक 15 जुलाई से प्रभावी होगा..."
                      value={announcementText}
                      onChange={(e) => setAnnouncementText(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-lg text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-rose-500"
                    />
                  </div>

                  <div className="flex gap-2.5 justify-end">
                    {broadcastMessage && (
                      <button
                        onClick={handleClearBroadcast}
                        className="px-4 py-2 bg-slate-950 hover:bg-slate-850 border border-slate-800 text-slate-400 hover:text-slate-200 rounded-lg text-xs font-bold transition cursor-pointer"
                      >
                        घोषणा साफ़ करें (Clear)
                      </button>
                    )}
                    <button
                      onClick={handleUpdateBroadcast}
                      className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow"
                    >
                      <Megaphone className="w-4 h-4" />
                      <span>घोषणा जारी करें (Publish Broadcast)</span>
                    </button>
                  </div>
                </div>

                {/* Simulated preview */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase text-slate-500">लाइव प्रीव्यू:</span>
                  {announcementText ? (
                    <div className="p-2 bg-rose-600 text-white rounded font-bold text-xs text-center border border-rose-500 animate-pulse">
                      📢 {announcementText}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-600 italic">कोई लाइव घोषणा सेट नहीं है।</p>
                  )}
                </div>
              </div>
            )}

            {/* TAB: SUPABASE STORAGE CONFIG */}
            {activeTab === "supabase" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold uppercase text-white tracking-wider flex items-center gap-2">
                    <Cloud className="w-5 h-5 text-amber-500 animate-pulse" />
                    <span>⚡ सुपरबेस क्लाउड सिंक (Supabase Live Sync Center)</span>
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-1">
                    यहाँ से आप अपने स्वयं के Supabase क्रेडेंशियल कॉन्फ़िगर कर सकते हैं। यह आपकी फिल्म दरों, निवेश स्तरों, प्राप्त पूंछताछों आदि को रीयल-टाइम में सिंक करेगा।
                  </p>
                </div>

                {/* DB CONNECTION STATUS HEADER CARDS */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                    <span className="block text-[10px] text-slate-500 uppercase font-bold">कनेक्शन स्थिति (DB Status)</span>
                    <div className="flex items-center gap-2">
                      {dbStatus === "connected" && (
                        <>
                          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span className="text-sm font-bold text-emerald-400">कनेक्टेड (Live Sync Active)</span>
                        </>
                      )}
                      {dbStatus === "connecting" && (
                        <>
                          <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
                          <span className="text-sm font-bold text-amber-400">कनेक्ट कर रहा है...</span>
                        </>
                      )}
                      {dbStatus === "tables_missing" && (
                        <>
                          <div className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-pulse" />
                          <span className="text-sm font-bold text-orange-400">कनेक्टेड, लेकिन टेबल अनुपस्थित हैं (Tables Missing)</span>
                        </>
                      )}
                      {dbStatus === "error" && (
                        <>
                          <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                          <span className="text-sm font-bold text-rose-400">कनेक्शन त्रुटि (Connection Error)</span>
                        </>
                      )}
                      {dbStatus === "not_configured" && (
                        <>
                          <div className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                          <span className="text-sm font-bold text-slate-400">कॉन्फ़िगर नहीं है (Not Configured)</span>
                        </>
                      )}
                    </div>
                    {dbErrorMsg && (
                      <p className="text-[11px] text-rose-400/90 leading-normal bg-rose-950/20 p-2.5 rounded-lg border border-rose-500/10 mt-1">
                        {dbErrorMsg}
                      </p>
                    )}
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                    <span className="block text-[10px] text-slate-500 uppercase font-bold">सुपरबेस विवरण (Connection Endpoint)</span>
                    <p className="text-xs text-slate-300 font-mono select-all truncate">
                      {customUrl || "Not Configured"}
                    </p>
                    <div className="pt-1 flex items-center gap-2">
                      <button 
                        onClick={reloadSupabaseData}
                        className="px-2.5 py-1 bg-slate-950 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-slate-300 rounded text-[10px] font-bold flex items-center gap-1 transition cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5 text-emerald-400" />
                        <span>रीलोड डेटा (Force Reload)</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* CONFIGURATION FORM */}
                <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] text-slate-400 uppercase font-bold mb-1">Supabase API URL:</label>
                      <input
                        type="text"
                        value={customUrl}
                        onChange={(e) => setCustomUrl(e.target.value)}
                        placeholder="https://your-project.supabase.co"
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-lg text-xs text-slate-200 font-mono focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-400 uppercase font-bold mb-1">Supabase Anon Key:</label>
                      <div className="relative">
                        <input
                          type={showKey ? "text" : "password"}
                          value={customKey}
                          onChange={(e) => setCustomKey(e.target.value)}
                          placeholder="your-anon-key..."
                          className="w-full pl-3 pr-10 py-2 bg-slate-950 border border-slate-850 rounded-lg text-xs text-slate-200 font-mono focus:outline-none focus:ring-1 focus:ring-amber-500"
                        />
                        <button
                          type="button"
                          onClick={() => setShowKey(!showKey)}
                          className="absolute right-2.5 top-2.5 text-slate-500 hover:text-slate-300 cursor-pointer"
                        >
                          {showKey ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-850">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleTestConnection}
                        disabled={isTesting}
                        className="px-4 py-2 bg-slate-950 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-slate-300 rounded-lg text-xs font-bold transition disabled:opacity-50 flex items-center gap-1.5 cursor-pointer"
                      >
                        <Wifi className="w-4 h-4 text-amber-500" />
                        <span>{isTesting ? "जाँच रहा है..." : "कनेक्शन जांचें (Test Connection)"}</span>
                      </button>

                      {localStorage.getItem("vp_custom_supabase_key") && (
                        <button
                          onClick={handleClearConfig}
                          className="px-3.5 py-2 bg-slate-950 hover:bg-rose-950/20 border border-rose-900/20 hover:border-rose-500/30 text-rose-400 rounded-lg text-xs font-bold transition cursor-pointer"
                        >
                          रीसेट क्रेडेंशियल (Reset API)
                        </button>
                      )}
                    </div>

                    <button
                      onClick={handleSaveConfig}
                      className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-md"
                    >
                      <Save className="w-4 h-4" />
                      <span>क्रेडेंशियल सहेजें (Save & Activate Sync)</span>
                    </button>
                  </div>

                  {/* TEST CONNECTION RESULT BANNER */}
                  {testResult.message && (
                    <div className={`p-4 rounded-xl text-xs font-bold flex items-start gap-2.5 border ${
                      testResult.success 
                        ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" 
                        : "bg-rose-500/10 border-rose-500/30 text-rose-400"
                    }`}>
                      {testResult.success ? <CheckCircle2 className="w-5 h-5 shrink-0" /> : <AlertCircle className="w-5 h-5 shrink-0" />}
                      <span>{testResult.message}</span>
                    </div>
                  )}
                </div>

                {/* SQL SCRIPT CHEAT SHEET */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wide flex items-center gap-1.5">
                        <Database className="w-4 h-4 text-emerald-400" />
                        <span>आवश्यक Supabase SQL स्कीमा (SQL Schema Setup Script)</span>
                      </h4>
                      <p className="text-[10px] text-slate-500 mt-0.5">
                        सिंक चालू करने के लिए इस SQL कोड को अपने Supabase SQL Editor में कॉपी करके Run करें।
                      </p>
                    </div>
                    <button
                      onClick={handleCopySql}
                      className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded-lg text-[10px] font-bold flex items-center gap-1.5 transition cursor-pointer"
                    >
                      {copiedSql ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">कॉपी हो गया!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>कॉपी SQL कोड (Copy Script)</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="relative">
                    <pre className="text-[11px] leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-850 text-emerald-500/90 font-mono h-48 overflow-y-scroll scrollbar-thin select-all">
{`-- Create schemas/tables for Vigya Paurush (VP) Supabase Sync
DROP TABLE IF EXISTS vp_admin_settings CASCADE;
DROP TABLE IF EXISTS vp_saved_plans CASCADE;
DROP TABLE IF EXISTS vp_user_inquiries CASCADE;
DROP TABLE IF EXISTS vp_monthly_honorarium_lvl CASCADE;
DROP TABLE IF EXISTS vp_special_investor_lvl3 CASCADE;
DROP TABLE IF EXISTS vp_team_sales_lvl2 CASCADE;
DROP TABLE IF EXISTS vp_investor_lvl1 CASCADE;
DROP TABLE IF EXISTS vp_film_roles CASCADE;

-- 1. Film Roles
CREATE TABLE vp_film_roles (
  id TEXT PRIMARY KEY,
  role TEXT NOT NULL,
  fee INTEGER NOT NULL
);

-- 2. Investor Table 1
CREATE TABLE vp_investor_lvl1 (
  id TEXT PRIMARY KEY,
  level TEXT NOT NULL,
  "plotLimit" TEXT NOT NULL,
  "initialCommission" TEXT NOT NULL,
  "dailyDeduction" TEXT NOT NULL,
  "minThreshold" TEXT NOT NULL
);

-- 3. Team Sales Table 2
CREATE TABLE vp_team_sales_lvl2 (
  id TEXT PRIMARY KEY,
  level TEXT NOT NULL,
  "plotLimit" TEXT NOT NULL,
  "commissionOrBonus" TEXT NOT NULL
);

-- 4. Special Investor Table 3
CREATE TABLE vp_special_investor_lvl3 (
  id TEXT PRIMARY KEY,
  level TEXT NOT NULL,
  "sqftRate" INTEGER NOT NULL,
  "plotLimit" TEXT NOT NULL,
  "commissionOrBonus" TEXT NOT NULL
);

-- 5. Monthly Honorarium Level
CREATE TABLE vp_monthly_honorarium_lvl (
  id TEXT PRIMARY KEY,
  points INTEGER NOT NULL,
  department TEXT NOT NULL,
  honorarium INTEGER NOT NULL
);

-- 6. User Inquiries
CREATE TABLE vp_user_inquiries (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  "interestType" TEXT NOT NULL,
  details TEXT NOT NULL,
  "createdAt" TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  "adminNotes" TEXT,
  "isResolved" BOOLEAN DEFAULT false
);

-- 7. Saved Simulation Plans
CREATE TABLE vp_saved_plans (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  type TEXT NOT NULL,
  summary TEXT NOT NULL,
  "createdAt" TEXT NOT NULL,
  "calcParams" JSONB NOT NULL
);

-- 8. Admin Settings
CREATE TABLE vp_admin_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);`}
                    </pre>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
