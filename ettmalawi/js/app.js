/* ================================================
   app.js — Constants, Shared Components & Root App
   ETT Malawi · Ujamaa Pamodzi Africa
   ================================================ */

"use strict";

const { useState, useCallback, useEffect } = React;

// ─────────────────────────────────────────────
// THEME CONSTANTS
// ─────────────────────────────────────────────
const OR      = "#ea6c0a";
const OR_D    = "#c25808";
const OR_PALE = "#fff4ec";
const OR_WASH = "#fff9f5";
const BLACK   = "#111111";
const INK     = "#1f2937";
const SIDEBAR_A = "#3B2621";
const SIDEBAR_B = "#3B2F2F";
const APP_NAME  = "ETT Malawi";

// ─────────────────────────────────────────────
// STATIC DATA
// ─────────────────────────────────────────────
const ROLE_CFG = {
  admin:                { label: "National Admin",        color: "#991b1b", bg: "#fee2e2", icon: "🛡️" },
  tot:                  { label: "Trainer of Trainers",   color: "#c25808", bg: "#fff4ec", icon: "🎓" },
  data_entry:           { label: "Data Entry Officer",    color: "#c25808", bg: "#fff4ec", icon: "📝" },
  district_coordinator: { label: "District Coordinator",  color: "#065f46", bg: "#d1fae5", icon: "🏛️" },
  viewer:               { label: "Viewer",                color: "#1e40af", bg: "#dbeafe", icon: "👁️" },
};

const CAN = {
  submitReport:  ["admin","tot","data_entry","district_coordinator"],
  approveReport: ["admin","district_coordinator"],
  manageUsers:   ["admin"],
  exportData:    ["admin","district_coordinator"],
};
const can = (role, act) => (CAN[act] || []).includes(role);

const USERS_INIT = [
  { id:"1", email:"admin@ujamaa.mw",  password:"admin123",  role:"admin",                name:"Grace Kamwendo",  district:null,       avatar:"GK", status:"active" },
  { id:"2", email:"tot@ujamaa.mw",    password:"tot123",    role:"tot",                  name:"TOT",             district:"Lilongwe", avatar:"TD", status:"active", clusterId:0 },
  { id:"3", email:"entry@ujamaa.mw",  password:"entry123",  role:"data_entry",           name:"John Banda",      district:"Lilongwe", avatar:"JB", status:"active" },
  { id:"4", email:"coord@ujamaa.mw",  password:"coord123",  role:"district_coordinator", name:"Mary Chirwa",     district:"Blantyre", avatar:"MC", status:"active" },
  { id:"5", email:"viewer@ujamaa.mw", password:"view123",   role:"viewer",               name:"Tawina Nyirenda", district:null,       avatar:"TN", status:"active" },
];

const REPORTS_INIT = [
  { id:1, school:"Kawale Primary",    district:"Lilongwe", zone:"Kawale Zone",  boys:34, girls:38, curriculum:"HIM",      session:"Topic 1: Getting to Know You",     status:"approved", submitted_by:"John Banda",  submitted_at:"2026-05-01", challenges:"Low attendance on day 1",  success:"Boys loved the Adjective Game" },
  { id:2, school:"Mbayani Primary",   district:"Blantyre", zone:"Mbayani Zone", boys:28, girls:32, curriculum:"GESD",     session:"Session 2: Intro to GESD",         status:"pending",  submitted_by:"Mary Chirwa", submitted_at:"2026-05-03", challenges:"None",                    success:"Girls loved the Private Parts song" },
  { id:3, school:"Zomba LEA School",  district:"Zomba",    zone:"Zomba Zone",   boys:0,  girls:41, curriculum:"GESD",     session:"Session 3: Awareness",             status:"approved", submitted_by:"John Banda",  submitted_at:"2026-05-04", challenges:"Venue too small",         success:"Great Gazelle Story participation" },
  { id:4, school:"Mzimba Primary",    district:"Mzimba",   zone:"Mzimba Zone",  boys:45, girls:0,  curriculum:"HIM",      session:"Topic 2: My Value System",         status:"rejected", submitted_by:"Mary Chirwa", submitted_at:"2026-05-05", challenges:"Some boys absent",        success:"Values discussion very lively" },
  { id:5, school:"Karonga Primary",   district:"Karonga",  zone:"Karonga Zone", boys:29, girls:31, curriculum:"Combined", session:"Topic 6 / Session 6 Combined",     status:"pending",  submitted_by:"John Banda",  submitted_at:"2026-05-06", challenges:"Rain disrupted session",  success:"Boys and girls worked well together" },
  { id:6, school:"Dedza Primary",     district:"Dedza",    zone:"Dedza Zone",   boys:38, girls:35, curriculum:"HIM",      session:"Topic 3: Intro to H.I.M",          status:"approved", submitted_by:"John Banda",  submitted_at:"2026-05-07", challenges:"None",                    success:"Strong verbal techniques uptake" },
  { id:7, school:"Dowa LEA School",   district:"Dowa",     zone:"Dowa Zone",    boys:0,  girls:44, curriculum:"GESD",     session:"Session 4: Verbal Techniques",     status:"pending",  submitted_by:"Mary Chirwa", submitted_at:"2026-05-08", challenges:"Short on time",           success:"Girls very confident saying NO!" },
];

const CLUSTERS = [
  { id:0, name:"Lilongwe Central Cluster",  district:"Lilongwe", lead:"TOT Demo",           schools:4, students:1240, progress:78, trained:3 },
  { id:1, name:"Lilongwe North Cluster",    district:"Lilongwe", lead:"Agnes Phiri",         schools:3, students:980,  progress:65, trained:2 },
  { id:2, name:"Blantyre South Cluster",    district:"Blantyre", lead:"John Mwale",          schools:3, students:890,  progress:85, trained:3 },
  { id:3, name:"Blantyre Girls Cluster",    district:"Blantyre", lead:"Mary Chirwa",         schools:3, students:760,  progress:72, trained:2 },
  { id:4, name:"Zomba Urban Cluster",       district:"Zomba",    lead:"Alinafe Banda",       schools:4, students:1380, progress:72, trained:3 },
  { id:5, name:"Mzimba Heritage Cluster",   district:"Mzimba",   lead:"Tawina Nyirenda",     schools:4, students:1050, progress:62, trained:3 },
  { id:6, name:"Karonga Lakeshore Cluster", district:"Karonga",  lead:"Chisomo Phiri",       schools:3, students:720,  progress:90, trained:2 },
  { id:7, name:"Dedza Highland Cluster",    district:"Dedza",    lead:"Patrick Kachingwe",   schools:3, students:560,  progress:45, trained:2 },
  { id:8, name:"Dowa Central Cluster",      district:"Dowa",     lead:"Loveness Chirambo",   schools:4, students:1100, progress:68, trained:3 },
  { id:9, name:"Mangochi Stars Cluster",    district:"Mangochi", lead:"Fatima Yusuf",        schools:3, students:680,  progress:55, trained:2 },
];

const DISTRICTS = [
  { name:"Lilongwe",   r:"Central",  s:"Active",    tots:105, schools:120, cov:35 },
  { name:"Blantyre",   r:"Southern", s:"Active",    tots:84,  schools:105, cov:28 },
  { name:"Zomba",      r:"Southern", s:"Active",    tots:54,  schools:72,  cov:18 },
  { name:"Mzimba",     r:"Northern", s:"Active",    tots:72,  schools:95,  cov:24 },
  { name:"Karonga",    r:"Northern", s:"Active",    tots:54,  schools:62,  cov:18 },
  { name:"Mangochi",   r:"Southern", s:"Active",    tots:66,  schools:90,  cov:22 },
  { name:"Kasungu",    r:"Central",  s:"Active",    tots:60,  schools:85,  cov:20 },
  { name:"Dedza",      r:"Central",  s:"Active",    tots:42,  schools:68,  cov:14 },
  { name:"Dowa",       r:"Central",  s:"Active",    tots:45,  schools:72,  cov:15 },
  { name:"Thyolo",     r:"Southern", s:"Active",    tots:48,  schools:68,  cov:16 },
  { name:"Mulanje",    r:"Southern", s:"Active",    tots:42,  schools:65,  cov:14 },
  { name:"Rumphi",     r:"Northern", s:"Active",    tots:45,  schools:48,  cov:15 },
  { name:"Chitipa",    r:"Northern", s:"Active",    tots:36,  schools:45,  cov:12 },
  { name:"Ntcheu",     r:"Central",  s:"Active",    tots:36,  schools:56,  cov:12 },
  { name:"Machinga",   r:"Southern", s:"Active",    tots:36,  schools:65,  cov:12 },
  { name:"Nkhotakota", r:"Central",  s:"Active",    tots:24,  schools:58,  cov:8  },
  { name:"Nkhata Bay", r:"Northern", s:"Active",    tots:30,  schools:52,  cov:10 },
  { name:"Balaka",     r:"Southern", s:"Active",    tots:36,  schools:48,  cov:12 },
  { name:"Chiradzulu", r:"Southern", s:"Completed", tots:30,  schools:38,  cov:10 },
  { name:"Mwanza",     r:"Southern", s:"Completed", tots:18,  schools:22,  cov:6  },
  { name:"Likoma",     r:"Northern", s:"Completed", tots:12,  schools:8,   cov:4  },
  { name:"Mchinji",    r:"Central",  s:"Planned",   tots:0,   schools:55,  cov:0  },
  { name:"Salima",     r:"Central",  s:"Planned",   tots:0,   schools:50,  cov:0  },
  { name:"Ntchisi",    r:"Central",  s:"Planned",   tots:0,   schools:42,  cov:0  },
  { name:"Phalombe",   r:"Southern", s:"Planned",   tots:0,   schools:40,  cov:0  },
  { name:"Chikwawa",   r:"Southern", s:"Active",    tots:30,  schools:55,  cov:10 },
  { name:"Nsanje",     r:"Southern", s:"Planned",   tots:0,   schools:35,  cov:0  },
  { name:"Neno",       r:"Southern", s:"Planned",   tots:0,   schools:25,  cov:0  },
];

const DISTRICT_INFO = {
  "Chitipa":    { lat:-9.70,  lng:33.27 }, "Karonga":    { lat:-9.93,  lng:33.93 },
  "Rumphi":     { lat:-11.01, lng:33.86 }, "Nkhata Bay": { lat:-11.62, lng:34.30 },
  "Likoma":     { lat:-12.06, lng:34.73 }, "Mzimba":     { lat:-11.90, lng:33.60 },
  "Nkhotakota": { lat:-12.92, lng:34.30 }, "Ntchisi":    { lat:-13.37, lng:33.87 },
  "Dowa":       { lat:-13.66, lng:33.94 }, "Kasungu":    { lat:-13.01, lng:33.47 },
  "Mchinji":    { lat:-13.80, lng:32.88 }, "Lilongwe":   { lat:-13.97, lng:33.79 },
  "Dedza":      { lat:-14.37, lng:34.33 }, "Ntcheu":     { lat:-14.83, lng:34.64 },
  "Salima":     { lat:-13.78, lng:34.44 }, "Mangochi":   { lat:-14.48, lng:35.27 },
  "Machinga":   { lat:-15.18, lng:35.52 }, "Zomba":      { lat:-15.39, lng:35.32 },
  "Chiradzulu": { lat:-15.68, lng:35.15 }, "Blantyre":   { lat:-15.79, lng:35.00 },
  "Mwanza":     { lat:-15.61, lng:34.52 }, "Thyolo":     { lat:-16.07, lng:35.14 },
  "Mulanje":    { lat:-15.93, lng:35.52 }, "Phalombe":   { lat:-15.81, lng:35.65 },
  "Chikwawa":   { lat:-16.03, lng:34.80 }, "Nsanje":     { lat:-16.92, lng:35.27 },
  "Balaka":     { lat:-14.98, lng:34.96 }, "Neno":       { lat:-15.40, lng:34.65 },
};

const HIM_SESSIONS = [
  { num:"Topic 1", title:"Getting to Know You",              dur:"60 min", hbg:"#1a3a5c", desc:"Boys explore identity through the Adjective Game and open discussion. Builds confidence and group trust from within.", pledge:"I am a young man / I live my life / I have feelings / I care / I can cry / I am real / I am the new African Man!", objectives:["Play the Adjective Game to build confidence","Explore personal identity and role models","Share views on gender openly"] },
  { num:"Topic 2", title:"My Value System",                  dur:"60 min", hbg:"#1a3a5c", desc:"Personal vs. social values — honesty, respect, caring. How values guide behaviour and shape gender identity.", pledge:null, objectives:["Define personal and social values","Connect values to everyday decisions","Explore how community shapes gender values"] },
  { num:"Topic 3", title:"Intro to H.I.M & Verbal Techniques",dur:"60 min", hbg:"#1a3a5c", desc:"The Hero in Me framework (Care · Safety · Growth · Confidence). Assertive verbal communication to prevent conflict.", pledge:null, objectives:["Understand the HIM framework","Learn assertive non-violent communication","Practice refusing peer pressure"] },
  { num:"Topic 4", title:"Hero in Me: Step-Up Strategies",   dur:"60 min", hbg:"#1a3a5c", desc:"Active bystandership. The 3 Ds: Direct, Distract, Delegate — safe intervention strategies when witnessing SGBV.", pledge:null, objectives:["Define bystander effect","Learn the 3 Ds: Direct, Distract, Delegate","Build confidence to act as a positive leader"] },
  { num:"Topic 5", title:"Referrals & Break the Silence",    dur:"60 min", hbg:"#1a3a5c", desc:"Break silence on SGBV. Map referral pathways and trusted adults. Overcome stigma of speaking up.", pledge:null, objectives:["Map trusted adults and referral points","Understand when and how to report SGBV","Overcome fear and stigma of speaking up"] },
  { num:"Topic 6", title:"Boys & Girls Combined Session",    dur:"90 min", hbg:"#1a3a5c", desc:"Joint graduation with GESD. Share learning, build mutual respect, sign school safety charter.", pledge:null, objectives:["Foster mutual respect between boys and girls","Reinforce HIM and GESD messages","Plan joint action and sign school safety charter"] },
];

const GESD_SESSIONS = [
  { num:"Session 1", title:"Getting to Know You",        dur:"60 min", hbg:"#5c1a3a", desc:"For girls to understand their personality, strengths, weaknesses, thoughts and beliefs. Identity exploration.", pledge:"These are my private parts / No one should touch them / No one should see them / No one should play with them", objectives:["Build group trust and safe space","Explore personal identity and strengths","Understand personality, thoughts and beliefs"] },
  { num:"Session 2", title:"Intro to GESD",              dur:"60 min", hbg:"#5c1a3a", desc:"GESD foundation: self-efficacy, self-empowerment, self-defence. The Attack Progression Scale (Verbal → Intimidation → Physical).", pledge:null, objectives:["Understand the GESD framework","Learn the Attack Progression Scale","Know that our safety is our responsibility"] },
  { num:"Session 3", title:"Awareness",                  dur:"60 min", hbg:"#5c1a3a", desc:"Prevent the Perpetrator Progression Pattern (PPP). Visible signs of awareness. Trust your inner voice.", pledge:"INTUITION / I can trust it — It is my Alarm / If I listen — it keeps me from all harm", objectives:["Understand the PPP","Recognise the 4 visible signs of awareness","Trust your inner voice — it is your alarm"] },
  { num:"Session 4", title:"Verbal Techniques",          dur:"60 min", hbg:"#5c1a3a", desc:"Voice prevents 85% of conflicts. The 5 uses of voice and 5 Personal Weapons: Spirit, Mind, Eyes, Voice, Body (SMEVB).", pledge:null, objectives:["Use voice as primary conflict prevention","Learn the 5 uses of voice","Know the 5 Personal Weapons (SMEVB)"] },
  { num:"Session 5", title:"Physical Techniques",        dur:"60 min", hbg:"#5c1a3a", desc:"Five Fingers of Emergency (Think·Yell·Run·Fight·Tell). Breaking the Silence — step out of secrecy to start healing.", pledge:"I am a girl, I believe in my capabilities / I have the right to education / I have the right to be treated with respect / I will not be silenced / I say No", objectives:["Learn 5 FED tools: Think, Yell, Run, Fight, Tell","Understand Breaking the Silence","Know abuse is never your fault"] },
  { num:"Session 6", title:"Combined Class — Boys & Girls",dur:"90 min", hbg:"#5c1a3a", desc:"Joint graduation with HIM. Celebrate learning, share pledges, sign safety charter.", pledge:null, objectives:["Share key learnings with boys","Build mutual respect and shared commitment","Create a joint action plan"] },
];

const SESSION_LISTS = {
  HIM:      ["Topic 1: Getting to Know You","Topic 2: My Value System","Topic 3: Intro to H.I.M & Verbal Techniques","Topic 4: Hero in Me: Step-Up Strategies","Topic 5: Referrals & Break the Silence","Topic 6: Boys & Girls Combined Session"],
  GESD:     ["Session 1: Getting to Know You","Session 2: Intro to GESD","Session 3: Awareness","Session 4: Verbal Techniques","Session 5: Physical Techniques","Session 6: Combined Class — Boys & Girls"],
  Combined: ["Topic 6 / Session 6: Boys & Girls Combined"],
};

const DISTRICT_LIST = ["Lilongwe","Blantyre","Zomba","Mzimba","Karonga","Mangochi","Kasungu","Dedza","Dowa","Thyolo","Rumphi","Chitipa","Machinga","Balaka","Chikwawa","Nkhotakota","Nkhata Bay","Mulanje","Ntcheu","Chiradzulu"];

const TRAININGS = [
  { name:"ETT Cohort 12 — Lilongwe Urban", loc:"Lilongwe", venue:"Lilongwe Teachers College",           trainers:"Grace Kamwendo, Peter Banda",      dates:"28 Apr — 3 May 2026",   pax:32, day:4, s:"active" },
  { name:"ETT Cohort 13 — Blantyre South", loc:"Blantyre", venue:"Soche Community Centre",              trainers:"Mary Chirwa, James Phiri",         dates:"29 Apr — 4 May 2026",   pax:28, day:3, s:"active" },
  { name:"ETT Cohort 14 — Mzimba North",   loc:"Mzimba",   venue:"Mzimba District Education Office",   trainers:"Agnes Nyirenda, Joseph Mhango",    dates:"5 May — 10 May 2026",   pax:25, day:null, s:"upcoming" },
  { name:"ETT Cohort 15 — Zomba Rural",    loc:"Zomba",    venue:"Zomba Rural District Hall",           trainers:"Esther Mzumara, David Mkandawire", dates:"12 May — 17 May 2026",  pax:30, day:null, s:"upcoming" },
  { name:"ETT Cohort 11 — Karonga",        loc:"Karonga",  venue:"Karonga CDSS",                        trainers:"Grace Kamwendo, Fatsani Ngoma",    dates:"14 Apr — 19 Apr 2026",  pax:26, day:6, s:"completed" },
  { name:"ETT Cohort 10 — Mangochi",       loc:"Mangochi", venue:"Mangochi Teachers Centre",            trainers:"Mary Chirwa, Peter Banda",         dates:"7 Apr — 12 Apr 2026",   pax:34, day:6, s:"completed" },
];

const CLUSTER_SCHOOLS = [
  { clusterId:0, schools:[{ name:"Kawale Primary",  lat:-13.95, lng:33.80 },{ name:"Chinsapo Primary", lat:-13.93, lng:33.78 },{ name:"Area 25 Primary", lat:-13.98, lng:33.82 }] },
  { clusterId:2, schools:[{ name:"Mbayani Primary", lat:-15.80, lng:35.02 },{ name:"Ndirande LEA",     lat:-15.78, lng:35.01 },{ name:"Chirimba Primary",lat:-15.82, lng:35.03 }] },
  { clusterId:4, schools:[{ name:"Zomba LEA",        lat:-15.39, lng:35.31 },{ name:"Domasi Primary",   lat:-15.30, lng:35.28 }] },
];

// ─────────────────────────────────────────────
// NAV CONFIG
// ─────────────────────────────────────────────
const NAV_GROUPS = {
  admin: [
    { group:"Main",    items:[{ id:"dashboard",l:"Dashboard",i:"⊞" },{ id:"submit",l:"Submit Report",i:"📝" },{ id:"reports",l:"All Reports",i:"📋" }] },
    { group:"Program", items:[{ id:"maps",l:"Maps",i:"🗺️" },{ id:"clusters",l:"School Clusters",i:"🏫" },{ id:"districts",l:"Districts",i:"📍" },{ id:"trainings",l:"Trainings",i:"🎓" },{ id:"curriculum",l:"Digital Curriculum",i:"📘" },{ id:"ett",l:"ETT Training",i:"📖" }] },
    { group:"Admin",   items:[{ id:"analytics",l:"Analytics",i:"📊" },{ id:"users",l:"User Management",i:"👥" },{ id:"impact",l:"Reports & Impact",i:"📈" },{ id:"about",l:"About",i:"ℹ️" }] },
  ],
  data_entry: [
    { group:"Main",    items:[{ id:"dashboard",l:"Dashboard",i:"⊞" },{ id:"submit",l:"Submit Report",i:"📝" },{ id:"my_reports",l:"My Reports",i:"📋" }] },
    { group:"Program", items:[{ id:"curriculum",l:"Digital Curriculum",i:"📘" },{ id:"ett",l:"ETT Training",i:"📖" }] },
  ],
  tot: [
    { group:"Main",       items:[{ id:"dashboard",l:"Dashboard",i:"⊞" },{ id:"submit",l:"Submit Report",i:"📝" },{ id:"my_reports",l:"My Reports",i:"📋" }] },
    { group:"My Cluster", items:[{ id:"clusters",l:"Assigned Cluster",i:"🏫" },{ id:"maps",l:"Cluster Map",i:"🗺️" },{ id:"districts",l:"District",i:"📍" },{ id:"curriculum",l:"Digital Curriculum",i:"📘" },{ id:"ett",l:"ETT Training",i:"📖" }] },
  ],
  district_coordinator: [
    { group:"Main",      items:[{ id:"dashboard",l:"Dashboard",i:"⊞" },{ id:"submit",l:"Submit Report",i:"📝" },{ id:"reports",l:"Reports",i:"📋" }] },
    { group:"Program",   items:[{ id:"maps",l:"Maps",i:"🗺️" },{ id:"clusters",l:"School Clusters",i:"🏫" },{ id:"districts",l:"Districts",i:"📍" },{ id:"curriculum",l:"Digital Curriculum",i:"📘" }] },
    { group:"Analytics", items:[{ id:"analytics",l:"Analytics",i:"📊" },{ id:"impact",l:"Reports & Impact",i:"📈" }] },
  ],
  viewer: [
    { group:"Main",    items:[{ id:"dashboard",l:"Dashboard",i:"⊞" }] },
    { group:"Program", items:[{ id:"reports",l:"Reports",i:"📋" },{ id:"maps",l:"Maps",i:"🗺️" },{ id:"clusters",l:"School Clusters",i:"🏫" },{ id:"districts",l:"Districts",i:"📍" },{ id:"curriculum",l:"Digital Curriculum",i:"📘" }] },
    { group:"Info",    items:[{ id:"analytics",l:"Analytics",i:"📊" },{ id:"about",l:"About",i:"ℹ️" }] },
  ],
};

const PUBLIC_NAV = [
  { group:"ETT Malawi", items:[
    { id:"dashboard",  l:"Program Overview",   i:"📊" },
    { id:"maps",       l:"Coverage Map",        i:"🗺️" },
    { id:"impact",     l:"Impact Stories",      i:"🌟" },
    { id:"trainings",  l:"Trainings",           i:"🎓" },
    { id:"curriculum", l:"Digital Curriculum",  i:"📘" },
    { id:"submit",     l:"Report a Concern",    i:"🛡️" },
    { id:"about",      l:"About ETT",           i:"ℹ️" },
  ]},
];

const PAGE_LABELS = {
  dashboard:"Dashboard", submit:"Report a Case", reports:"All Reports", my_reports:"My Reports",
  maps:"Maps", clusters:"School Clusters", districts:"Districts", trainings:"Trainings",
  curriculum:"Digital Curriculum", ett:"ETT Training", analytics:"Analytics",
  users:"User Management", impact:"Reports & Impact", about:"About", login:"Sign In",
};

// ─────────────────────────────────────────────
// SHARED UI COMPONENTS
// ─────────────────────────────────────────────
const AfricaLogo = ({ size = 34, variant = "orange" }) =>
  React.createElement("span", {
    style: { width:size, height:size, borderRadius:Math.max(8,Math.round(size*.25)), background: variant==="black" ? BLACK : OR, display:"inline-flex", alignItems:"center", justifyContent:"center", boxShadow: variant==="flat" ? "none" : "0 8px 22px rgba(17,17,17,.14)", overflow:"hidden", flexShrink:0 }
  },
    React.createElement("img", { src:"assets/icons/africalogo.svg", alt:"Africa map logo", style:{ width:"68%", height:"68%", objectFit:"contain", display:"block" } })
  );

const Badge = ({ text, color = OR, bg = OR_PALE }) =>
  React.createElement("span", { style:{ padding:"2px 9px", borderRadius:20, fontSize:10.5, fontWeight:700, color, background:bg, whiteSpace:"nowrap" } }, text);

const Pill = ({ s }) => {
  const m = { Active:{c:OR_D,bg:OR_PALE}, Completed:{c:"#065f46",bg:"#d1fae5"}, Planned:{c:"#6b7280",bg:"#f3f4f6"}, approved:{c:"#065f46",bg:"#d1fae5"}, pending:{c:"#92400e",bg:"#fef9c3"}, rejected:{c:"#991b1b",bg:"#fee2e2"} }[s] || {c:"#6b7280",bg:"#f3f4f6"};
  return React.createElement(Badge, { text: s.charAt(0).toUpperCase()+s.slice(1), color:m.c, bg:m.bg });
};

const ProgBar = ({ pct, color = OR }) =>
  React.createElement("div", { style:{ height:5, background:"#e5e7eb", borderRadius:3, overflow:"hidden" } },
    React.createElement("div", { style:{ height:"100%", width:`${Math.min(pct,100)}%`, background:color, borderRadius:3 } })
  );

const Card = ({ children, style: e = {} }) =>
  React.createElement("div", { style:{ background:"rgba(255,255,255,.96)", border:"1px solid #f0d7c1", borderRadius:14, padding:14, boxShadow:"0 10px 28px rgba(59,38,33,.06)", ...e } }, children);

const SH = ({ title, action }) =>
  React.createElement("div", { style:{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 } },
    React.createElement("h3", { style:{ margin:0, fontSize:14, fontWeight:700 } }, title),
    action
  );

const Kicker = ({ text }) =>
  React.createElement("div", { style:{ fontSize:10, fontWeight:700, letterSpacing:1.3, textTransform:"uppercase", color:OR, marginBottom:3 } }, text);

const StatCard = ({ icon, label, value, color = OR, sub }) =>
  React.createElement(Card, { style:{ textAlign:"center", padding:13 } },
    React.createElement("div", { style:{ width:32, height:32, borderRadius:7, background:OR_PALE, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 8px", fontSize:14 } }, icon),
    React.createElement("div", { style:{ fontSize:24, fontWeight:700, color, lineHeight:1 } }, value),
    React.createElement("div", { style:{ fontSize:10.5, color:"#9ca3af", marginTop:3 } }, label),
    sub && React.createElement("div", { style:{ fontSize:10, color:"#d1d5db", marginTop:1 } }, sub)
  );

const TH = ({ cols }) =>
  React.createElement("thead", null,
    React.createElement("tr", { style:{ background:OR_PALE } },
      ...cols.map(c => React.createElement("th", { key:c, style:{ padding:"6px 9px", textAlign:"left", fontSize:10, fontWeight:700, color:OR_D, textTransform:"uppercase", letterSpacing:.4, borderBottom:"1px solid #e5e7eb", whiteSpace:"nowrap" } }, c))
    )
  );

const FilterBar = ({ options, active, onChange, search, onSearch, searchPlaceholder }) =>
  React.createElement("div", { style:{ display:"flex", gap:6, marginBottom:12, flexWrap:"wrap", alignItems:"center" } },
    ...options.map(o => React.createElement("button", { key:o.v, onClick:()=>onChange(o.v), style:{ padding:"3px 11px", borderRadius:20, border:"1px solid", borderColor:active===o.v ? OR : "#e5e7eb", background:active===o.v ? OR : "#fff", color:active===o.v ? "#fff" : "#6b7280", fontSize:11.5, fontWeight:600, cursor:"pointer" } }, o.l)),
    onSearch && React.createElement("input", { placeholder:searchPlaceholder||"Search...", value:search, onChange:e=>onSearch(e.target.value), style:{ marginLeft:"auto", padding:"4px 11px", borderRadius:20, border:"1px solid #e5e7eb", fontSize:11.5, outline:"none", width:175, fontFamily:"inherit" } })
  );

const Btn = ({ children, onClick, variant="primary", size="md", disabled=false, full=false, style:e={} }) => {
  const v = {
    primary:   { background:OR,        color:"#fff", border:"none",                   boxShadow:"0 8px 18px rgba(234,108,10,.18)" },
    secondary: { background:"#fff",    color:BLACK,  border:`1px solid ${OR}`,         boxShadow:"none" },
    danger:    { background:"#dc2626", color:"#fff", border:"none",                   boxShadow:"none" },
    ghost:     { background:"#fff7ef", color:BLACK,  border:"1px solid #f0d7c1",      boxShadow:"none" },
    success:   { background:"#15803d", color:"#fff", border:"none",                   boxShadow:"none" },
    dark:      { background:BLACK,     color:"#fff", border:"none",                   boxShadow:"none" },
  };
  const sz = { sm:{ padding:"4px 10px", fontSize:11 }, md:{ padding:"7px 15px", fontSize:12.5 }, lg:{ padding:"11px 22px", fontSize:14 } };
  return React.createElement("button", {
    onClick: disabled ? undefined : onClick, disabled,
    style:{ borderRadius:9, fontFamily:"inherit", cursor:disabled?"not-allowed":"pointer", display:"inline-flex", alignItems:"center", gap:5, fontWeight:800, transition:"all .13s", opacity:disabled?0.6:1, width:full?"100%":"auto", justifyContent:full?"center":"flex-start", ...v[variant], ...sz[size], ...e }
  }, children);
};

const FInput = ({ label, value, onChange, ...p }) =>
  React.createElement("div", { style:{ marginBottom:11 } },
    label && React.createElement("label", { style:{ display:"block", fontSize:11.5, fontWeight:700, marginBottom:3, color:"#374151" } }, label),
    React.createElement("input", { value, onChange, style:{ width:"100%", padding:"7px 10px", border:"1px solid #e5e7eb", borderRadius:6, fontSize:12.5, fontFamily:"inherit", background:"#fafafa", outline:"none", boxSizing:"border-box" }, ...p })
  );

const FSelect = ({ label, value, onChange, children }) =>
  React.createElement("div", { style:{ marginBottom:11 } },
    label && React.createElement("label", { style:{ display:"block", fontSize:11.5, fontWeight:700, marginBottom:3, color:"#374151" } }, label),
    React.createElement("select", { value, onChange, style:{ width:"100%", padding:"7px 10px", border:"1px solid #e5e7eb", borderRadius:6, fontSize:12.5, fontFamily:"inherit", background:"#fafafa", outline:"none" } }, children)
  );

const FArea = ({ label, value, onChange, ...p }) =>
  React.createElement("div", { style:{ marginBottom:11 } },
    label && React.createElement("label", { style:{ display:"block", fontSize:11.5, fontWeight:700, marginBottom:3, color:"#374151" } }, label),
    React.createElement("textarea", { value, onChange, style:{ width:"100%", padding:"7px 10px", border:"1px solid #e5e7eb", borderRadius:6, fontSize:12.5, fontFamily:"inherit", background:"#fafafa", outline:"none", resize:"vertical", minHeight:75, boxSizing:"border-box" }, ...p })
  );

const Modal = ({ title, children, onClose, width=520 }) =>
  React.createElement("div", {
    onClick: e => { if (e.target===e.currentTarget) onClose(); },
    style:{ position:"fixed", inset:0, background:"rgba(0,0,0,.52)", zIndex:9000, display:"flex", alignItems:"center", justifyContent:"center", padding:16 }
  },
    React.createElement("div", { style:{ background:"#fff", borderRadius:12, width, maxWidth:"95vw", maxHeight:"90vh", overflow:"auto", boxShadow:"0 20px 60px rgba(0,0,0,.3)" } },
      React.createElement("div", { style:{ padding:"16px 18px 11px", borderBottom:"1px solid #e5e7eb", display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, background:"#fff", zIndex:1 } },
        React.createElement("h3", { style:{ margin:0, fontSize:14, fontWeight:700 } }, title),
        React.createElement("button", { onClick:onClose, style:{ background:"none", border:"none", fontSize:18, cursor:"pointer", color:"#9ca3af" } }, "✕")
      ),
      React.createElement("div", { style:{ padding:"16px 18px" } }, children)
    )
  );

const Toast = ({ msg, onClose }) =>
  React.createElement("div", { style:{ position:"fixed", bottom:16, right:16, background:"#1c1008", color:"#fff", padding:"10px 14px", borderRadius:8, fontSize:12.5, fontWeight:600, zIndex:99999, boxShadow:"0 4px 18px rgba(0,0,0,.3)", borderLeft:`3px solid ${OR}`, display:"flex", alignItems:"center", gap:10 } },
    msg,
    React.createElement("span", { onClick:onClose, style:{ cursor:"pointer", opacity:.5, fontSize:14 } }, "✕")
  );

// ─────────────────────────────────────────────
// ROOT APP
// ─────────────────────────────────────────────
function App() {
  const [user,        setUser]        = useState(null);
  const [page,        setPage]        = useState("dashboard");
  const [reports,     setReports]     = useState(REPORTS_INIT);
  const [toast,       setToast]       = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mapFocus,    setMapFocus]    = useState(null);

  const showToast = useCallback(msg => { setToast(msg); setTimeout(() => setToast(null), 3800); }, []);
  const addReport    = r  => setReports(p => [{ id: Date.now(), ...r }, ...p]);
  const updateStatus = (id, status) => setReports(p => p.map(r => r.id === id ? { ...r, status } : r));
  const openMapTarget = target => { setMapFocus(target); setPage("maps"); };

  useEffect(() => { if (page !== "dashboard") setSidebarOpen(false); }, [page]);

  const publicPages = ["dashboard","submit","maps","trainings","about","login","impact","curriculum"];

  const renderPage = () => {
    if (page === "login") return React.createElement(LoginPage, { onLogin: u => { setUser(u); setPage("dashboard"); }, onRegister: u => { setUser(u); setPage("dashboard"); }, onPublicView: () => { setUser(null); setPage("dashboard"); } });
    if (!user && !publicPages.includes(page)) return React.createElement(LoginPage, { onLogin: u => { setUser(u); setPage("dashboard"); }, onRegister: u => { setUser(u); setPage("dashboard"); }, onPublicView: () => { setUser(null); setPage("dashboard"); } });
    if (!user && ["users","reports","analytics","my_reports"].includes(page)) return React.createElement(Card, { style:{ maxWidth:500 } }, React.createElement("h2", null, "🔒 Restricted Page"), React.createElement("p", { style:{ color:"#6b7280" } }, "This page is only available to authorized ETT staff members."), React.createElement(Btn, { onClick: () => setPage("login") }, "Staff Login"));

    switch(page) {
      case "dashboard":  return React.createElement(Dashboard,      { user, reports, setPage });
      case "submit":     return React.createElement(SubmitReport,   { user, onSubmit: addReport, showToast });
      case "reports":
      case "my_reports": return React.createElement(ReportsPage,    { user, reports, onUpdateStatus: updateStatus, showToast });
      case "maps":       return React.createElement(MapsPage,       { setPage, user, focus: mapFocus });
      case "clusters":   return React.createElement(ClustersPage,   { user, setPage, onOpenMap: openMapTarget });
      case "districts":  return React.createElement(DistrictsPage,  { user, onOpenMap: openMapTarget });
      case "trainings":  return React.createElement(TrainingsPage,  null);
      case "curriculum": return React.createElement(CurriculumPage, null);
      case "ett":        return React.createElement(ETTPage,        null);
      case "analytics":  return React.createElement(AnalyticsPage,  { reports });
      case "users":      return React.createElement(UsersPage,      { user, showToast });
      case "impact":     return React.createElement(ImpactPage,     { reports, showToast, user });
      case "about":      return React.createElement(AboutPage,      null);
      default:           return React.createElement(Dashboard,      { user, reports, setPage });
    }
  };

  return React.createElement(React.Fragment, null,

    React.createElement("div", { style:{ minHeight:"100vh", background:"#f5f7fb", display:"flex" } },

      /* Sidebar */
      React.createElement(Sidebar, { page, setPage, user, onLogout: () => { setUser(null); setPage("dashboard"); }, open: sidebarOpen, onClose: () => setSidebarOpen(false) }),

      React.createElement("div", { style:{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" } },

        /* ── Top Bar ── */
        React.createElement("div", {
          style:{ background:"rgba(255,255,255,.96)", borderBottom:"1px solid #f3e4d7", padding:"0 18px", height:52, display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0, zIndex:100, boxShadow:"0 2px 12px rgba(59,38,33,.06)" }
        },
          /* Left */
          React.createElement("div", { style:{ display:"flex", alignItems:"center", gap:8 } },
            page === "dashboard"
              ? React.createElement("button", {
                  onClick: () => setSidebarOpen(!sidebarOpen),
                  style:{ border:"none", background: sidebarOpen ? OR_PALE : "transparent", cursor:"pointer", padding:"7px 8px", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", transition:"all .13s", flexShrink:0 }
                },
                  React.createElement("svg", { width:20, height:20, viewBox:"0 0 24 24", fill:"none", stroke: sidebarOpen ? OR_D : "#374151", strokeWidth:"2.2" },
                    sidebarOpen
                      ? React.createElement(React.Fragment, null, React.createElement("line",{x1:18,y1:6,x2:6,y2:18}), React.createElement("line",{x1:6,y1:6,x2:18,y2:18}))
                      : React.createElement(React.Fragment, null, React.createElement("line",{x1:3,y1:6,x2:21,y2:6}), React.createElement("line",{x1:3,y1:12,x2:21,y2:12}), React.createElement("line",{x1:3,y1:18,x2:21,y2:18}))
                  )
                )
              : React.createElement("button", {
                  onClick: () => setPage("dashboard"),
                  style:{ border:"1px solid #e5e7eb", background:"#fff", cursor:"pointer", padding:"6px 12px", borderRadius:8, display:"flex", alignItems:"center", gap:5, fontSize:13, fontWeight:700, color:"#374151", transition:"all .13s", flexShrink:0 }
                },
                  React.createElement("svg",{ width:14,height:14,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5" }, React.createElement("polyline",{points:"15 18 9 12 15 6"})),
                  "Back"
                ),
            React.createElement("div", { style:{ display:"flex", alignItems:"center", gap:7 } },
              React.createElement(AfricaLogo, { size:26 }),
              React.createElement("div", { style:{ fontSize:14, color:"#9ca3af", fontWeight:600 } },
                "ETT Malawi",
                page !== "dashboard" && React.createElement(React.Fragment, null,
                  React.createElement("span", { style:{ margin:"0 6px", opacity:.35 } }, "›"),
                  React.createElement("b", { style:{ color:"#111", fontSize:14 } }, PAGE_LABELS[page]||page)
                )
              )
            )
          ),
          /* Right */
          React.createElement("div", { style:{ display:"flex", alignItems:"center", gap:8 } },
            user
              ? React.createElement("div", { style:{ display:"flex", alignItems:"center", gap:8 } },
                  React.createElement("div", { style:{ background:OR_PALE, color:OR_D, padding:"5px 13px", borderRadius:20, fontSize:13, fontWeight:700, cursor:"pointer", display:"flex", alignItems:"center", gap:6 }, onClick: () => setPage("dashboard") },
                    ROLE_CFG[user.role].icon, " ", user.name
                  ),
                  React.createElement("button", {
                    onClick: () => { setUser(null); setPage("dashboard"); },
                    style:{ background:"#fff", border:"1.5px solid #f0d7c1", borderRadius:9, padding:"5px 13px", fontSize:13, fontWeight:700, cursor:"pointer", color:"#374151", fontFamily:"inherit", display:"flex", alignItems:"center", gap:5 }
                  }, "↩ Sign Out")
                )
              : React.createElement(Btn, { size:"sm", onClick: () => setPage("login") }, "Sign In")
          )
        ),

        /* ── Content ── */
        React.createElement("div", {
          "data-content": "",
          style:{ flex:1, overflowY:"auto", display:"flex", flexDirection:"column", alignItems:"center", padding:"24px 20px" }
        },
          React.createElement("div", { style:{ width:"100%", maxWidth:1400, flex:1 } }, renderPage()),

          /* Footer */
          React.createElement("div", { style:{ width:"100%", maxWidth:1400, marginTop:40, paddingTop:20, paddingBottom:20, borderTop:"1px solid #f0d7c1", textAlign:"center", flexShrink:0 } },
            React.createElement("div", { style:{ display:"flex", alignItems:"center", justifyContent:"center", gap:8, marginBottom:6 } },
              React.createElement(AfricaLogo, { size:20, variant:"orange" }),
              React.createElement("span", { style:{ fontSize:12.5, fontWeight:800, color:BLACK } }, "ETT Malawi")
            ),
            React.createElement("div", { style:{ fontSize:12, fontWeight:600, color:"#374151", marginBottom:3 } }, "Empowering the Boys and Girls to fight SGBV"),
            React.createElement("div", { style:{ fontSize:11.5, color:"#6b7280", marginBottom:4 } }, "Child Protection and Empowerment Program"),
            React.createElement("div", { style:{ fontSize:10.5, color:"#9ca3af", marginBottom:10 } }, "© 2026 Ujamaa Pamodzi Africa. All rights reserved."),
            React.createElement("div", { style:{ display:"flex", justifyContent:"center", gap:14, flexWrap:"wrap" } },
              ...[["🆘","Child Helpline","116"],["👮","VSU Police","997"],["📧","Email","info@ujamaa.mw"]].map(([icon,label,val]) =>
                React.createElement("span", { key:label, style:{ fontSize:10.5, color:"#9ca3af", display:"flex", alignItems:"center", gap:4 } },
                  icon, " ", React.createElement("b", { style:{ color:"#6b7280" } }, label+":"), " ", val
                )
              )
            )
          )
        )
      )
    ),

    toast && React.createElement(Toast, { msg: toast, onClose: () => setToast(null) })
  );
}

// Boot
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(App));
