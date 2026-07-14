-- Create schemas/tables for Vigya Paurush (VP) Supabase Sync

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
  "adminNotes" TEXT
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

INSERT INTO vp_investor_lvl1 (id, level, "plotLimit", "initialCommission", "dailyDeduction", "minThreshold") VALUES
('1', 'कोपार्टनर', '1 प्लॉट तक', '31% कमीशन', '31% को 100% मानकर 2.7% प्रतिदिन कटौती', '5% से कम नहीं'),
('2', 'काउंसलर', 'अगले 2 प्लॉट तक', '30% कमीशन', '30% को 100% मानकर 2.4% प्रतिदिन कटौती', '7% से कम नहीं'),
('3', 'डीलरशिप', 'अगले 3 प्लॉट तक', '28.5% कमीशन', '28.5% को 100% मानकर 2.1% प्रतिदिन कटौती', '8.5% से कम नहीं'),
('4', 'डिस्ट्रीब्यूटरशिप', '4 प्लॉट तक', '26.5% कमीशन', '26.5% को 100% मानकर 1.8% प्रतिदिन कटौती', '10% से कम नहीं'),
('5', 'मेंटरशिप', 'अगले 5 प्लॉट तक', '24% कमीशन', '24% को 100% मानकर 1.5% प्रतिदिन कटौती', '11% से कम नहीं'),
('6', 'लीडरशिप', 'अगले 6 प्लॉट तक', '21% कमीशन', '21% को 100% मानकर 1.2% प्रतिदिन कटौती', '12% से कम नहीं'),
('7', 'सेल्समैन', 'अगले 7 प्लॉट तक', '17.5% बोनस', '17.5% को 100% मानकर 0.9% प्रतिदिन कटौती', '13% से कम नहीं');

INSERT INTO vp_team_sales_lvl2 (id, level, "plotLimit", "commissionOrBonus") VALUES
('1', 'बायर', 'इस प्रकार के प्लॉट के विक्रय पर', '4% कमीशन'),
('2', 'एजेंटशिप', 'अगले 2 प्लॉट के विक्रय तक', '6% कमीशन'),
('3', 'सेल्समैनशिप', 'अगले 3 प्लॉट के विक्रय तक', '8% कमीशन'),
('4', 'लीडरशिप', 'अगले 4 प्लॉट के विक्रय तक', '10% कमीशन'),
('5', 'मेंटरशिप', 'अगले 5 प्लॉट के विक्रय तक', '12% कमीशन'),
('6', 'डिस्ट्रीब्यूटरशिप', 'अगले 6 प्लॉट के विक्रय तक', '14% कमीशन'),
('7', 'डीलरशिप', 'अगले 7 प्लॉट के विक्रय तक', '16% बोनस'),
('8', 'काउंसलरशिप', 'अगले 8 प्लॉट के विक्रय तक', '18% कमीशन'),
('9', 'कोपार्टनरशिप', 'अगले 9 प्लॉट के विक्रय तक', '20% बोनस');

INSERT INTO vp_special_investor_lvl3 (id, level, "sqftRate", "plotLimit", "commissionOrBonus") VALUES
('1', 'कोपार्टनर', 1550, 'अगले 1 प्लॉट तक', '31% कमीशन'),
('2', 'काउंसलर', 1500, 'अगले 2 प्लॉट तक', '30% कमीशन'),
('3', 'डीलरशिप', 1450, 'अगले 3 प्लॉट तक', '28.5% बोनस'),
('4', 'डिस्ट्रीब्यूटरशिप', 1400, 'अगले 4 प्लॉट तक', '26.5% कमीशन'),
('5', 'मेंटरशिप', 1350, 'अगले 5 प्लॉट तक', '24% बोनस'),
('6', 'लीडरशिप', 1300, 'अगले 6 प्लॉट तक', '21% कमीशन'),
('7', 'सेल्समैन', 1250, 'अगले 7 प्लॉट तक', '17.5% कमीशन'),
('8', 'एजेंट', 1100, 'अगले 8 प्लॉट तक', '13.5% बोनस'),
('9', 'बायर', 1050, 'अगले 9 प्लॉट तक', '9% कमीशन');

INSERT INTO vp_monthly_honorarium_lvl (id, points, department, honorarium) VALUES
('1', 23, 'तृतीय श्रेणी प्रोडक्ट विक्रय', 3000),
('2', 68, 'द्वितीय श्रेणी प्रोडक्ट विक्रय', 4500),
('3', 201, 'प्रथम श्रेणी प्रोडक्ट विक्रय', 6000),
('4', 601, 'प्रोडक्ट विक्रय', 10000),
('5', 1100, 'सर्विस/सेवा', 15000),
('6', 1800, 'मानव संसाधन', 20000),
('7', 2600, 'मार्केटिंग/विपणन', 25000),
('8', 3500, 'रख-रखाव', 30000),
('9', 4500, 'प्रोडक्ट उत्पादन', 35000),
('10', 5600, 'प्रबंधन', 40000),
('11', 6800, 'रिसर्च/विचारण', 45000),
('12', 8100, 'वित्तपोषण', 50000),
('13', 9500, 'निवेशन', 55000),
('14', 11000, 'पूंजी प्रबंधन', 60000),
('15', 12600, 'सम्पत्ति प्रबंधन', 65000),
('16', 14300, 'बौद्धिक संपदा प्रबंधन', 70000);

INSERT INTO vp_admin_settings (key, value) VALUES
('broadcast', 'सूचना: विज्ञ पौरुष मोशन पिक्चर्स के आगामी फिल्म प्रोजेक्ट ''पुरुषार्थ'' के लिए कलाकारों और निवेशकों का पंजीकरण शुरू हो चुका है!');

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
