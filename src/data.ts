/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  FilmRoleFee,
  InvestorLevel1,
  TeamSaleLevel,
  SpecialInvestorLevel,
  MonthlyHonorariumLevel,
} from "./types";

export const FILM_ROLE_FEES: FilmRoleFee[] = [
  { id: "1", role: "स्पॉट बॉय", fee: 5000 },
  { id: "2", role: "फोटोग्राफी/वीडियोग्राफी", fee: 10000 },
  { id: "3", role: "कहानीकार", fee: 20000 },
  { id: "4", role: "आर्टिस्ट", fee: 30000 },
  { id: "5", role: "प्रोडक्शन सुपरवाइजर", fee: 40000 },
  { id: "6", role: "प्रोडक्शन मैनेजर", fee: 50000 },
  { id: "7", role: "डायरेक्टर", fee: 60000 },
  { id: "8", role: "निर्माता", fee: 70000 },
];

export const INVESTOR_TABLE_1: InvestorLevel1[] = [
  {
    id: "1",
    level: "कोपार्टनर",
    plotLimit: "1 प्लॉट तक",
    initialCommission: "31% कमीशन",
    dailyDeduction: "31% को 100% मानकर 2.7% प्रतिदिन कटौती",
    minThreshold: "5% से कम नहीं",
  },
  {
    id: "2",
    level: "काउंसलर",
    plotLimit: "अगले 2 प्लॉट तक",
    initialCommission: "30% कमीशन",
    dailyDeduction: "30% को 100% मानकर 2.4% प्रतिदिन कटौती",
    minThreshold: "7% से कम नहीं",
  },
  {
    id: "3",
    level: "डीलरशिप",
    plotLimit: "अगले 3 प्लॉट तक",
    initialCommission: "28.5% कमीशन",
    dailyDeduction: "28.5% को 100% मानकर 2.1% प्रतिदिन कटौती",
    minThreshold: "8.5% से कम नहीं",
  },
  {
    id: "4",
    level: "डिस्ट्रीब्यूटरशिप",
    plotLimit: "4 प्लॉट तक",
    initialCommission: "26.5% कमीशन",
    dailyDeduction: "26.5% को 100% मानकर 1.8% प्रतिदिन कटौती",
    minThreshold: "10% से कम नहीं",
  },
  {
    id: "5",
    level: "मेंटरशिप",
    plotLimit: "अगले 5 प्लॉट तक",
    initialCommission: "24% कमीशन",
    dailyDeduction: "24% को 100% मानकर 1.5% प्रतिदिन कटौती",
    minThreshold: "11% से कम नहीं",
  },
  {
    id: "6",
    level: "लीडरशिप",
    plotLimit: "अगले 6 प्लॉट तक",
    initialCommission: "21% कमीशन",
    dailyDeduction: "21% को 100% मानकर 1.2% प्रतिदिन कटौती",
    minThreshold: "12% से कम नहीं",
  },
  {
    id: "7",
    level: "सेल्समैन",
    plotLimit: "अगले 7 प्लॉट तक",
    initialCommission: "17.5% बोनस",
    dailyDeduction: "17.5% को 100% मानकर 0.9% प्रतिदिन कटौती",
    minThreshold: "13% से कम नहीं",
  },
];

export const TEAM_SALES_TABLE_2: TeamSaleLevel[] = [
  {
    id: "1",
    level: "बायर",
    plotLimit: "इस प्रकार के प्लॉट के विक्रय पर",
    commissionOrBonus: "4% कमीशन",
  },
  {
    id: "2",
    level: "एजेंटशिप",
    plotLimit: "अगले 2 प्लॉट के विक्रय तक",
    commissionOrBonus: "6% कमीशन",
  },
  {
    id: "3",
    level: "सेल्समैनशिप",
    plotLimit: "अगले 3 प्लॉट के विक्रय तक",
    commissionOrBonus: "8% कमीशन",
  },
  {
    id: "4",
    level: "लीडरशिप",
    plotLimit: "अगले 4 प्लॉट के विक्रय तक",
    commissionOrBonus: "10% कमीशन",
  },
  {
    id: "5",
    level: "मेंटरशिप",
    plotLimit: "अगले 5 प्लॉट के विक्रय तक",
    commissionOrBonus: "12% कमीशन",
  },
  {
    id: "6",
    level: "डिस्ट्रीब्यूटरशिप",
    plotLimit: "अगले 6 प्लॉट के विक्रय तक",
    commissionOrBonus: "14% कमीशन",
  },
  {
    id: "7",
    level: "डीलरशिप",
    plotLimit: "अगले 7 प्लॉट के विक्रय तक",
    commissionOrBonus: "16% बोनस",
  },
  {
    id: "8",
    level: "काउंसलरशिप",
    plotLimit: "अगले 8 प्लॉट के विक्रय तक",
    commissionOrBonus: "18% कमीशन",
  },
  {
    id: "9",
    level: "कोपार्टनरशिप",
    plotLimit: "अगले 9 प्लॉट के विक्रय तक",
    commissionOrBonus: "20% बोनस",
  },
];

export const SPECIAL_INVESTOR_TABLE_3: SpecialInvestorLevel[] = [
  {
    id: "1",
    level: "कोपार्टनर",
    sqftRate: 1550,
    plotLimit: "अगले 1 प्लॉट तक",
    commissionOrBonus: "31% कमीशन",
  },
  {
    id: "2",
    level: "काउंसलर",
    sqftRate: 1500,
    plotLimit: "अगले 2 प्लॉट तक",
    commissionOrBonus: "30% कमीशन",
  },
  {
    id: "3",
    level: "डीलरशिप",
    sqftRate: 1450,
    plotLimit: "अगले 3 प्लॉट तक",
    commissionOrBonus: "28.5% बोनस",
  },
  {
    id: "4",
    level: "डिस्ट्रीब्यूटरशिप",
    sqftRate: 1400,
    plotLimit: "अगले 4 प्लॉट तक",
    commissionOrBonus: "26.5% कमीशन",
  },
  {
    id: "5",
    level: "मेंटरशिप",
    sqftRate: 1350,
    plotLimit: "अगले 5 प्लॉट तक",
    commissionOrBonus: "24% बोनस",
  },
  {
    id: "6",
    level: "लीडरशिप",
    sqftRate: 1300,
    plotLimit: "अगले 6 प्लॉट तक",
    commissionOrBonus: "21% कमीशन",
  },
  {
    id: "7",
    level: "सेल्समैन",
    sqftRate: 1250,
    plotLimit: "अगले 7 प्लॉट तक",
    commissionOrBonus: "17.5% कमीशन",
  },
  {
    id: "8",
    level: "एजेंट",
    sqftRate: 1100,
    plotLimit: "अगले 8 प्लॉट तक",
    commissionOrBonus: "13.5% बोनस",
  },
  {
    id: "9",
    level: "बायर",
    sqftRate: 1050,
    plotLimit: "अगले 9 प्लॉट तक",
    commissionOrBonus: "9% कमीशन",
  },
];

export const MONTHLY_HONORARIUM_TABLE: MonthlyHonorariumLevel[] = [
  { id: "1", points: 23, department: "तृतीय श्रेणी प्रोडक्ट विक्रय", honorarium: 3000 },
  { id: "2", points: 68, department: "द्वितीय श्रेणी प्रोडक्ट विक्रय", honorarium: 4500 },
  { id: "3", points: 201, department: "प्रथम श्रेणी प्रोडक्ट विक्रय", honorarium: 6000 },
  { id: "4", points: 601, department: "प्रोडक्ट विक्रय", honorarium: 10000 },
  { id: "5", points: 1100, department: "सर्विस/सेवा", honorarium: 15000 },
  { id: "6", points: 1800, department: "मानव संसाधन", honorarium: 20000 },
  { id: "7", points: 2600, department: "मार्केटिंग/विपणन", honorarium: 25000 },
  { id: "8", points: 3500, department: "रख-रखाव", honorarium: 30000 },
  { id: "9", points: 4500, department: "प्रोडक्ट उत्पादन", honorarium: 35000 },
  { id: "10", points: 5600, department: "प्रबंधन", honorarium: 40000 },
  { id: "11", points: 6800, department: "रिसर्च/विचारण", honorarium: 45000 },
  { id: "12", points: 8100, department: "वित्तपोषण", honorarium: 50000 },
  { id: "13", points: 9500, department: "निवेशन", honorarium: 55000 },
  { id: "14", points: 11000, department: "पूंजी प्रबंधन", honorarium: 60000 },
  { id: "15", points: 12600, department: "सम्पत्ति प्रबंधन", honorarium: 65000 },
  { id: "16", points: 14300, department: "बौद्धिक संपदा प्रबंधन", honorarium: 70000 },
];
