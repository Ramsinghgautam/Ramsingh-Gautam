/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface FilmRoleFee {
  id: string;
  role: string;
  fee: number;
}

export interface InvestorLevel1 {
  id: string;
  level: string;
  plotLimit: string;
  initialCommission: string;
  dailyDeduction: string;
  minThreshold: string;
}

export interface TeamSaleLevel {
  id: string;
  level: string;
  plotLimit: string;
  commissionOrBonus: string;
}

export interface SpecialInvestorLevel {
  id: string;
  level: string;
  sqftRate: number;
  plotLimit: string;
  commissionOrBonus: string;
}

export interface MonthlyHonorariumLevel {
  id: string;
  points: number;
  department: string;
  honorarium: number;
}

export interface PaymentLog {
  id: string;
  paymentId: string;
  amount: number;
  purpose: string;
  payerName: string;
  payerPhone: string;
  payerEmail: string;
  status: "success" | "failed";
  createdAt: string;
}

