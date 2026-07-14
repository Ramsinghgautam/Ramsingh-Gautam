/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import {
  FilmRoleFee,
  InvestorLevel1,
  TeamSaleLevel,
  SpecialInvestorLevel,
  MonthlyHonorariumLevel,
  PaymentLog,
} from "../types";
import {
  FILM_ROLE_FEES,
  INVESTOR_TABLE_1,
  TEAM_SALES_TABLE_2,
  SPECIAL_INVESTOR_TABLE_3,
  MONTHLY_HONORARIUM_TABLE,
} from "../data";
import { getSupabaseClient, getSupabaseConfig } from "../lib/supabase";

export interface UserInquiry {
  id: string;
  name: string;
  phone: string;
  interestType: string; // "role" | "plot" | "investor" | "general"
  details: string;
  createdAt: string;
  submittedAt?: string; // Compatible naming
  status: "new" | "reviewed";
  isResolved?: boolean; // Compatible naming
  adminNotes?: string;
}

export interface SavedPlan {
  id: string;
  title: string;
  type: "role" | "deduction" | "special";
  summary: string;
  createdAt: string;
  calcParams: any;
}

export type DbStatus = "not_configured" | "connecting" | "connected" | "tables_missing" | "error";

interface AppContextType {
  // View Modes (both names supported)
  currentViewMode: "user" | "admin";
  viewMode: "user" | "admin";
  setViewMode: (mode: "user" | "admin") => void;

  // System Parameter States
  filmRoles: FilmRoleFee[];
  investorLvl1: InvestorLevel1[];
  teamSalesLvl2: TeamSaleLevel[];
  specialInvestorLvl3: SpecialInvestorLevel[];
  monthlyHonorariumLvl: MonthlyHonorariumLevel[];

  // Admin Actions (singular and plural supported)
  updateFilmRole: (id: string, updated: Partial<FilmRoleFee>) => void;
  updateFilmRoles: (roles: FilmRoleFee[]) => void;
  updateInvestorLvl1: (listOrId: InvestorLevel1[] | string, updated?: Partial<InvestorLevel1>) => void;
  updateTeamSalesLvl2: (listOrId: TeamSaleLevel[] | string, updated?: Partial<TeamSaleLevel>) => void;
  updateSpecialInvestorLvl3: (listOrId: SpecialInvestorLevel[] | string, updated?: Partial<SpecialInvestorLevel>) => void;
  updateMonthlyHonorariumLvl: (listOrId: MonthlyHonorariumLevel[] | string, updated?: Partial<MonthlyHonorariumLevel>) => void;
  resetAllToDefault: () => void;
  resetToDefault: () => void;

  // User Inquiries Submitted
  inquiries: UserInquiry[];
  addInquiry: (inquiry: Omit<UserInquiry, "id" | "createdAt" | "status">) => void;
  updateInquiryStatus: (id: string, status: "new" | "reviewed", notes?: string) => void;
  resolveInquiry: (id: string) => void;
  deleteInquiry: (id: string) => void;

  // Saved calculation plans
  savedPlans: SavedPlan[];
  savePlan: (plan: Omit<SavedPlan, "id" | "createdAt">) => void;
  deletePlan: (id: string) => void;

  // Razorpay Payments
  payments: PaymentLog[];
  addPayment: (payment: Omit<PaymentLog, "id" | "createdAt" | "status">) => Promise<void>;
  deletePayment: (id: string) => Promise<void>;

  // Admin Broadcast Announcement (both names supported)
  adminBroadcast: string;
  broadcastMessage: string;
  setAdminBroadcast: (msg: string) => void;
  setBroadcastMessage: (msg: string) => void;

  // Supabase Database Status and dynamic settings
  dbStatus: DbStatus;
  dbErrorMsg: string;
  testSupabaseConnection: (customUrl?: string, customKey?: string) => Promise<{ success: boolean; message: string }>;
  saveCustomSupabaseConfig: (url: string, key: string) => void;
  clearCustomSupabaseConfig: () => void;
  reloadSupabaseData: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentViewMode, setViewMode] = useState<"user" | "admin">("user");

  // Supabase connection state
  const [dbStatus, setDbStatus] = useState<DbStatus>("not_configured");
  const [dbErrorMsg, setDbErrorMsg] = useState<string>("");

  // Base parameters state loaded from localStorage or default static tables
  const [filmRoles, setFilmRoles] = useState<FilmRoleFee[]>(() => {
    const local = localStorage.getItem("vp_film_roles");
    return local ? JSON.parse(local) : FILM_ROLE_FEES;
  });

  const [investorLvl1, setInvestorLvl1] = useState<InvestorLevel1[]>(() => {
    const local = localStorage.getItem("vp_investor_lvl1");
    return local ? JSON.parse(local) : INVESTOR_TABLE_1;
  });

  const [teamSalesLvl2, setTeamSalesLvl2] = useState<TeamSaleLevel[]>(() => {
    const local = localStorage.getItem("vp_team_sales_lvl2");
    return local ? JSON.parse(local) : TEAM_SALES_TABLE_2;
  });

  const [specialInvestorLvl3, setSpecialInvestorLvl3] = useState<SpecialInvestorLevel[]>(() => {
    const local = localStorage.getItem("vp_special_investor_lvl3");
    return local ? JSON.parse(local) : SPECIAL_INVESTOR_TABLE_3;
  });

  const [monthlyHonorariumLvl, setMonthlyHonorariumLvl] = useState<MonthlyHonorariumLevel[]>(() => {
    const local = localStorage.getItem("vp_monthly_honorarium_lvl");
    return local ? JSON.parse(local) : MONTHLY_HONORARIUM_TABLE;
  });

  const [inquiries, setInquiries] = useState<UserInquiry[]>(() => {
    const local = localStorage.getItem("vp_user_inquiries");
    if (local) {
      try {
        return JSON.parse(local);
      } catch (e) {
        console.error(e);
      }
    }
    const defaultTime = new Date(Date.now() - 3600000 * 2).toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
    return [
      {
        id: "demo-1",
        name: "राजेश कुमार सिंह",
        phone: "9876543210",
        interestType: "investor",
        details: "कोपार्टनर के रूप में 1 प्लॉट के कमीशन और कटौती सिमुलेशन के बारे में जानकारी चाहिए।",
        createdAt: defaultTime,
        submittedAt: defaultTime,
        status: "new",
        isResolved: false
      },
      {
        id: "demo-2",
        name: "अमित कुमार मौर्या",
        phone: "7654321098",
        interestType: "role",
        details: "डायरेक्टर और कहानीकार की प्रशिक्षण फीस एवं आगामी फिल्म प्रोजेक्ट के रोल के बारे में प्रश्न।",
        createdAt: defaultTime,
        submittedAt: defaultTime,
        status: "reviewed",
        isResolved: true,
        adminNotes: "परामर्श के लिए फोन पर बात हो गई है।"
      }
    ];
  });

  const [savedPlans, setSavedPlans] = useState<SavedPlan[]>(() => {
    const local = localStorage.getItem("vp_saved_plans");
    return local ? JSON.parse(local) : [];
  });

  const [payments, setPayments] = useState<PaymentLog[]>(() => {
    const local = localStorage.getItem("vp_payments");
    if (local) {
      try {
        return JSON.parse(local);
      } catch (e) {
        console.error(e);
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem("vp_payments", JSON.stringify(payments));
  }, [payments]);

  const [adminBroadcast, setAdminBroadcastState] = useState<string>(() => {
    return localStorage.getItem("vp_admin_broadcast") || "सूचना: विज्ञ पौरुष मोशन पिक्चर्स के आगामी फिल्म प्रोजेक्ट 'पुरुषार्थ' के लिए कलाकारों और निवेशकों का पंजीकरण शुरू हो चुका है!";
  });

  // Local Storage Backups
  useEffect(() => {
    localStorage.setItem("vp_film_roles", JSON.stringify(filmRoles));
  }, [filmRoles]);

  useEffect(() => {
    localStorage.setItem("vp_investor_lvl1", JSON.stringify(investorLvl1));
  }, [investorLvl1]);

  useEffect(() => {
    localStorage.setItem("vp_team_sales_lvl2", JSON.stringify(teamSalesLvl2));
  }, [teamSalesLvl2]);

  useEffect(() => {
    localStorage.setItem("vp_special_investor_lvl3", JSON.stringify(specialInvestorLvl3));
  }, [specialInvestorLvl3]);

  useEffect(() => {
    localStorage.setItem("vp_monthly_honorarium_lvl", JSON.stringify(monthlyHonorariumLvl));
  }, [monthlyHonorariumLvl]);

  useEffect(() => {
    localStorage.setItem("vp_user_inquiries", JSON.stringify(inquiries));
  }, [inquiries]);

  useEffect(() => {
    localStorage.setItem("vp_saved_plans", JSON.stringify(savedPlans));
  }, [savedPlans]);

  // Primary Supabase Loader / Sync
  const reloadSupabaseData = async () => {
    const client = getSupabaseClient() as any;
    if (!client) {
      setDbStatus("not_configured");
      return;
    }

    setDbStatus("connecting");
    setDbErrorMsg("");

    try {
      // Fetch film roles
      const { data: rolesData, error: rolesErr } = await client.from("vp_film_roles").select("*").order("id");
      
      if (rolesErr) {
        if (rolesErr.code === "PGRST116" || rolesErr.code === "PGRST205" || rolesErr.message.includes("relation") || rolesErr.message.includes("does not exist") || rolesErr.message.includes("schema cache") || rolesErr.message.includes("Could not find the table")) {
          setDbStatus("tables_missing");
          setDbErrorMsg("डेटाबेस टेबल अभी मौजूद नहीं हैं। कृपया SQL स्क्रिप्ट को चलाएं।");
          return;
        }
        throw rolesErr;
      }

      // If we got here, tables exist! Let's pull everything
      if (rolesData && rolesData.length > 0) {
        setFilmRoles(rolesData as FilmRoleFee[]);
      }

      const { data: inv1Data } = await client.from("vp_investor_lvl1").select("*").order("id");
      if (inv1Data && inv1Data.length > 0) {
        setInvestorLvl1(inv1Data as InvestorLevel1[]);
      }

      const { data: teamData } = await client.from("vp_team_sales_lvl2").select("*").order("id");
      if (teamData && teamData.length > 0) {
        setTeamSalesLvl2(teamData as TeamSaleLevel[]);
      }

      const { data: specData } = await client.from("vp_special_investor_lvl3").select("*").order("id");
      if (specData && specData.length > 0) {
        setSpecialInvestorLvl3(specData as SpecialInvestorLevel[]);
      }

      const { data: monthlyData } = await client.from("vp_monthly_honorarium_lvl").select("*").order("id");
      if (monthlyData && monthlyData.length > 0) {
        setMonthlyHonorariumLvl(monthlyData as MonthlyHonorariumLevel[]);
      }

      const { data: inqData } = await client.from("vp_user_inquiries").select("*").order("createdAt", { ascending: false });
      if (inqData) {
        const processed = inqData.map((inq: any) => ({
          ...inq,
          submittedAt: inq.submittedAt || inq.createdAt,
          isResolved: inq.isResolved !== undefined ? inq.isResolved : (inq.status === "reviewed")
        }));
        setInquiries(processed as UserInquiry[]);
      }

      const { data: plansData } = await client.from("vp_saved_plans").select("*").order("createdAt", { ascending: false });
      if (plansData) {
        setSavedPlans(plansData as SavedPlan[]);
      }

      // Safe retrieval of payments
      try {
        const { data: paymentsData } = await client.from("vp_payments").select("*").order("createdAt", { ascending: false });
        if (paymentsData) {
          setPayments(paymentsData as PaymentLog[]);
        }
      } catch (payErr) {
        console.warn("Could not fetch vp_payments from Supabase (table might not exist yet):", payErr);
      }

      const { data: settingsData } = await client.from("vp_admin_settings").select("*").eq("key", "broadcast");
      if (settingsData && settingsData.length > 0) {
        setAdminBroadcastState(settingsData[0].value);
      }

      setDbStatus("connected");
    } catch (err: any) {
      console.error("Supabase load error:", err);
      setDbStatus("error");
      setDbErrorMsg(err?.message || "सुपरबेस डेटाबेस से संपर्क करने में समस्या हुई।");
    }
  };

  // Sync with Supabase on mount
  useEffect(() => {
    reloadSupabaseData();
  }, []);

  // Save dynamically typed configurations
  const saveCustomSupabaseConfig = (url: string, key: string) => {
    localStorage.setItem("vp_custom_supabase_url", url);
    localStorage.setItem("vp_custom_supabase_key", key);
    reloadSupabaseData();
  };

  const clearCustomSupabaseConfig = () => {
    localStorage.removeItem("vp_custom_supabase_url");
    localStorage.removeItem("vp_custom_supabase_key");
    setDbStatus("not_configured");
    setDbErrorMsg("");
  };

  // Connection tester
  const testSupabaseConnection = async (customUrl?: string, customKey?: string) => {
    const config = getSupabaseConfig();
    const url = customUrl || config.url;
    const key = customKey || config.anonKey;

    if (!key) {
      return { success: false, message: "Anon Key प्रदान नहीं की गई है।" };
    }

    try {
      const client = createClient(url, key);
      const { error } = await client.from("vp_film_roles").select("id").limit(1);
      
      if (error) {
        if (error.code === "PGRST116" || error.code === "PGRST205" || error.message.includes("relation") || error.message.includes("does not exist") || error.message.includes("schema cache") || error.message.includes("Could not find the table")) {
          return { 
            success: false, 
            message: "कनेक्शन सफल रहा! लेकिन डेटाबेस टेबल अभी तक नहीं बनाई गई हैं। कृपया SQL स्क्रिप्ट चलाएं।" 
          };
        }
        return { success: false, message: `त्रुटि: ${error.message} (कोड: ${error.code})` };
      }
      return { success: true, message: "डेटाबेस से कनेक्शन सफलतापूर्वक स्थापित हो गया है!" };
    } catch (err: any) {
      return { success: false, message: `विफलता: ${err?.message || err}` };
    }
  };

  // Parameter Setters
  const updateFilmRole = async (id: string, updated: Partial<FilmRoleFee>) => {
    setFilmRoles(prev => prev.map(item => item.id === id ? { ...item, ...updated } : item));
    const client = getSupabaseClient() as any;
    if (client && dbStatus === "connected") {
      const existing = filmRoles.find(item => item.id === id);
      if (existing) {
        await client.from("vp_film_roles").upsert({ ...existing, ...updated });
      }
    }
  };

  const updateFilmRoles = async (roles: FilmRoleFee[]) => {
    setFilmRoles(roles);
    const client = getSupabaseClient() as any;
    if (client && dbStatus === "connected") {
      await client.from("vp_film_roles").upsert(roles);
    }
  };

  const updateInvestorLvl1 = async (listOrId: InvestorLevel1[] | string, updated?: Partial<InvestorLevel1>) => {
    if (Array.isArray(listOrId)) {
      setInvestorLvl1(listOrId);
      const client = getSupabaseClient() as any;
      if (client && dbStatus === "connected") {
        await client.from("vp_investor_lvl1").upsert(listOrId);
      }
    } else {
      const id = listOrId;
      setInvestorLvl1(prev => prev.map(item => item.id === id ? { ...item, ...updated } : item));
      const client = getSupabaseClient() as any;
      if (client && dbStatus === "connected") {
        const existing = investorLvl1.find(item => item.id === id);
        if (existing) {
          await client.from("vp_investor_lvl1").upsert({ ...existing, ...updated });
        }
      }
    }
  };

  const updateTeamSalesLvl2 = async (listOrId: TeamSaleLevel[] | string, updated?: Partial<TeamSaleLevel>) => {
    if (Array.isArray(listOrId)) {
      setTeamSalesLvl2(listOrId);
      const client = getSupabaseClient() as any;
      if (client && dbStatus === "connected") {
        await client.from("vp_team_sales_lvl2").upsert(listOrId);
      }
    } else {
      const id = listOrId;
      setTeamSalesLvl2(prev => prev.map(item => item.id === id ? { ...item, ...updated } : item));
      const client = getSupabaseClient() as any;
      if (client && dbStatus === "connected") {
        const existing = teamSalesLvl2.find(item => item.id === id);
        if (existing) {
          await client.from("vp_team_sales_lvl2").upsert({ ...existing, ...updated });
        }
      }
    }
  };

  const updateSpecialInvestorLvl3 = async (listOrId: SpecialInvestorLevel[] | string, updated?: Partial<SpecialInvestorLevel>) => {
    if (Array.isArray(listOrId)) {
      setSpecialInvestorLvl3(listOrId);
      const client = getSupabaseClient() as any;
      if (client && dbStatus === "connected") {
        await client.from("vp_special_investor_lvl3").upsert(listOrId);
      }
    } else {
      const id = listOrId;
      setSpecialInvestorLvl3(prev => prev.map(item => item.id === id ? { ...item, ...updated } : item));
      const client = getSupabaseClient() as any;
      if (client && dbStatus === "connected") {
        const existing = specialInvestorLvl3.find(item => item.id === id);
        if (existing) {
          await client.from("vp_special_investor_lvl3").upsert({ ...existing, ...updated });
        }
      }
    }
  };

  const updateMonthlyHonorariumLvl = async (listOrId: MonthlyHonorariumLevel[] | string, updated?: Partial<MonthlyHonorariumLevel>) => {
    if (Array.isArray(listOrId)) {
      setMonthlyHonorariumLvl(listOrId);
      const client = getSupabaseClient() as any;
      if (client && dbStatus === "connected") {
        await client.from("vp_monthly_honorarium_lvl").upsert(listOrId);
      }
    } else {
      const id = listOrId;
      setMonthlyHonorariumLvl(prev => prev.map(item => item.id === id ? { ...item, ...updated } : item));
      const client = getSupabaseClient() as any;
      if (client && dbStatus === "connected") {
        const existing = monthlyHonorariumLvl.find(item => item.id === id);
        if (existing) {
          await client.from("vp_monthly_honorarium_lvl").upsert({ ...existing, ...updated });
        }
      }
    }
  };

  const setAdminBroadcast = async (msg: string) => {
    setAdminBroadcastState(msg);
    localStorage.setItem("vp_admin_broadcast", msg);
    const client = getSupabaseClient() as any;
    if (client && dbStatus === "connected") {
      await client.from("vp_admin_settings").upsert({ key: "broadcast", value: msg });
    }
  };

  const resetAllToDefault = async () => {
    setFilmRoles(FILM_ROLE_FEES);
    setInvestorLvl1(INVESTOR_TABLE_1);
    setTeamSalesLvl2(TEAM_SALES_TABLE_2);
    setSpecialInvestorLvl3(SPECIAL_INVESTOR_TABLE_3);
    setMonthlyHonorariumLvl(MONTHLY_HONORARIUM_TABLE);
    setAdminBroadcastState("सूचना: विज्ञ पौरुष मोशन पिक्चर्स के आगामी फिल्म प्रोजेक्ट 'पुरुषार्थ' के लिए कलाकारों और निवेशकों का पंजीकरण शुरू हो चुका है!");
    
    localStorage.removeItem("vp_film_roles");
    localStorage.removeItem("vp_investor_lvl1");
    localStorage.removeItem("vp_team_sales_lvl2");
    localStorage.removeItem("vp_special_investor_lvl3");
    localStorage.removeItem("vp_monthly_honorarium_lvl");
    localStorage.removeItem("vp_admin_broadcast");

    const client = getSupabaseClient() as any;
    if (client && dbStatus === "connected") {
      try {
        await Promise.all([
          client.from("vp_film_roles").upsert(FILM_ROLE_FEES),
          client.from("vp_investor_lvl1").upsert(INVESTOR_TABLE_1),
          client.from("vp_team_sales_lvl2").upsert(TEAM_SALES_TABLE_2),
          client.from("vp_special_investor_lvl3").upsert(SPECIAL_INVESTOR_TABLE_3),
          client.from("vp_monthly_honorarium_lvl").upsert(MONTHLY_HONORARIUM_TABLE),
          client.from("vp_admin_settings").upsert({ key: "broadcast", value: "सूचना: विज्ञ पौरुष मोशन पिक्चर्स के आगामी फिल्म प्रोजेक्ट 'पुरुषार्थ' के लिए कलाकारों और निवेशकों का पंजीकरण शुरू हो चुका है!" })
        ]);
        await reloadSupabaseData();
      } catch (err) {
        console.error("Error pushing reset values to Supabase:", err);
      }
    }
  };

  // Inquiry actions
  const addInquiry = async (inquiry: Omit<UserInquiry, "id" | "createdAt" | "status">) => {
    const timestamp = new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
    const newInquiry: UserInquiry = {
      ...inquiry,
      id: "inq-" + Date.now(),
      createdAt: timestamp,
      submittedAt: timestamp,
      status: "new",
      isResolved: false
    };
    setInquiries(prev => [newInquiry, ...prev]);
    const client = getSupabaseClient() as any;
    if (client && dbStatus === "connected") {
      await client.from("vp_user_inquiries").insert(newInquiry);
    }
  };

  const updateInquiryStatus = async (id: string, status: "new" | "reviewed", notes?: string) => {
    setInquiries(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          status,
          isResolved: status === "reviewed",
          adminNotes: notes !== undefined ? notes : item.adminNotes
        };
      }
      return item;
    }));
    const client = getSupabaseClient() as any;
    if (client && dbStatus === "connected") {
      const updates: any = { status, isResolved: status === "reviewed" };
      if (notes !== undefined) updates.adminNotes = notes;
      await client.from("vp_user_inquiries").update(updates).eq("id", id);
    }
  };

  const resolveInquiry = async (id: string) => {
    setInquiries(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          status: "reviewed" as const,
          isResolved: true
        };
      }
      return item;
    }));
    const client = getSupabaseClient() as any;
    if (client && dbStatus === "connected") {
      await client.from("vp_user_inquiries").update({ status: "reviewed", isResolved: true }).eq("id", id);
    }
  };

  const deleteInquiry = async (id: string) => {
    setInquiries(prev => prev.filter(item => item.id !== id));
    const client = getSupabaseClient() as any;
    if (client && dbStatus === "connected") {
      await client.from("vp_user_inquiries").delete().eq("id", id);
    }
  };

  // Saved plan actions
  const savePlan = async (plan: Omit<SavedPlan, "id" | "createdAt">) => {
    const newPlan: SavedPlan = {
      ...plan,
      id: "plan-" + Date.now(),
      createdAt: new Date().toLocaleDateString("hi-IN", { day: "numeric", month: "long", year: "numeric" })
    };
    setSavedPlans(prev => [newPlan, ...prev]);
    const client = getSupabaseClient() as any;
    if (client && dbStatus === "connected") {
      await client.from("vp_saved_plans").insert(newPlan);
    }
  };

  const deletePlan = async (id: string) => {
    setSavedPlans(prev => prev.filter(item => item.id !== id));
    const client = getSupabaseClient() as any;
    if (client && dbStatus === "connected") {
      await client.from("vp_saved_plans").delete().eq("id", id);
    }
  };

  const addPayment = async (payment: Omit<PaymentLog, "id" | "createdAt" | "status">) => {
    const timestamp = new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
    const newPayment: PaymentLog = {
      ...payment,
      id: "pay-" + Date.now(),
      status: "success",
      createdAt: timestamp
    };
    setPayments(prev => [newPayment, ...prev]);
    const client = getSupabaseClient() as any;
    if (client && dbStatus === "connected") {
      try {
        await client.from("vp_payments").insert(newPayment);
      } catch (e) {
        console.error("Error inserting payment in Supabase:", e);
      }
    }
  };

  const deletePayment = async (id: string) => {
    setPayments(prev => prev.filter(item => item.id !== id));
    const client = getSupabaseClient() as any;
    if (client && dbStatus === "connected") {
      try {
        await client.from("vp_payments").delete().eq("id", id);
      } catch (e) {
        console.error("Error deleting payment in Supabase:", e);
      }
    }
  };

  return (
    <AppContext.Provider
      value={{
        currentViewMode,
        viewMode: currentViewMode,
        setViewMode,
        filmRoles,
        investorLvl1,
        teamSalesLvl2,
        specialInvestorLvl3,
        monthlyHonorariumLvl,
        updateFilmRole,
        updateFilmRoles,
        updateInvestorLvl1,
        updateTeamSalesLvl2,
        updateSpecialInvestorLvl3,
        updateMonthlyHonorariumLvl,
        resetAllToDefault,
        resetToDefault: resetAllToDefault,
        inquiries,
        addInquiry,
        updateInquiryStatus,
        resolveInquiry,
        deleteInquiry,
        savedPlans,
        savePlan,
        deletePlan,
        payments,
        addPayment,
        deletePayment,
        adminBroadcast,
        broadcastMessage: adminBroadcast,
        setAdminBroadcast,
        setBroadcastMessage: setAdminBroadcast,
        dbStatus,
        dbErrorMsg,
        testSupabaseConnection,
        saveCustomSupabaseConfig,
        clearCustomSupabaseConfig,
        reloadSupabaseData
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
