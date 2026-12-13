import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  LayoutDashboard,
  TrendingUp,
  Wallet,
  Package,
  Users,
  ShieldAlert,
  Bell,
  Bot,
  FileText,
  MessageSquare,
  Settings,
  LogOut,
  CheckCircle2,
  Sparkles,
  Sun,
  Moon,
  Globe,
  Mail,
  Lock,
  UserPlus,
  ArrowRight,
  GitBranch,
  Download,
  Send,
  Activity,
  AlertTriangle,
  Target,
  BarChart3,
  Cpu,
  Layers,
  Building2,
  Sliders,
  Plus,
  Check,
  Briefcase,
  ShoppingBag,
  Clock,
  Award,
  Eye,
  EyeOff,
  RefreshCw,
  MapPin,
  ShieldCheck,
  Zap,
  Menu,
  X,
  History,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Upload,
  Home,
} from 'lucide-react';
import './App.css';

// ==================== 100% COMPLETE BILINGUAL DICTIONARY (EN / AR) ====================
const UI_TEXT = {
  en: {
    brandName: 'QuadraMind ELSEWEDY AI',
    brandTagline: 'ENTERPRISE GUARDIAN',
    systemOnline: 'SYSTEM ONLINE',
    spatial3DBadge: '3D SPATIAL BI',
    liveWebglBadge: '3D LIVE ENGINE',
    welcomeEyebrow: '— WELCOME TO —',
    welcomeSub:
      'The intelligent guardian that watches your business 24/7, flags risks before they happen and recommends the best decision.',
    signInToDash: 'Sign in to dashboard',
    createAccount: 'Create account',
    signIn: 'Sign in',
    backWelcome: '← Back to Welcome',
    pillAgents: '11 AI agents',
    pillMonitor: 'Real-time monitoring',
    pillAlerts: 'Early-warning alerts',
    authPitchTitleSignIn: 'Eleven AI agents watching your business so you don’t have to.',
    authPitchTitleSignUp: 'Create your executive account and launch your 3D workspace.',
    authPitchSub:
      'Sales, finance, inventory and people data in one place, with warnings that arrive before the problem does.',
    authSubSignIn: 'Welcome back. Sign in with your registered executive account.',
    authSubSignUp: 'Set up your profile & choose your company workspace in seconds.',
    signInP1: 'Use the work email and password you registered with.',
    signInP2: 'You go straight back to your workspace and your 11 AI agents.',
    signInP3: 'Registered on this device? Tap your account to launch it in one click.',
    signUpP1: 'Enter your name, work email and a password.',
    signUpP2: 'Your profile is saved on this device and the Elsewedy live-data workspace opens right away.',
    signUpP3: 'Next time, just use Sign in with the same email.',
    companyOptional: 'Optional — leave empty to use the Elsewedy workspace.',
    fullName: 'Full name',
    fullNamePh: 'Enter your full name',
    companyName: 'Company / Client Name',
    companyNamePh: 'e.g. Elsewedy Electric',
    workspacePreset: 'Enterprise Workspace Profile',
    presetElsewedy: 'Elsewedy Electric — Enterprise Workspace (Live Flagship Data)',
    exitHomeBtn: 'Exit to Home Page',
    workEmail: 'Work email',
    password: 'Password',
    haveAccount: 'Already have an account?',
    noAccount: 'New here?',
    savedAccountsQuick: 'Registered Accounts (Click to Launch Workspace):',
    errFillAll: 'Please fill in all required fields to continue.',
    errInvalidLogin: 'Account not found. Please create an account first or check your email.',
    liveAgentsOnline: 'Live · all 11 agents online',
    navOverview: 'Overview',
    navOverviewSub: 'Executive 3D Hub',
    navSales: 'Sales',
    navSalesSub: 'Revenue & Orders',
    navFinance: 'Finance',
    navFinanceSub: 'Cash & Receivables',
    navInventory: 'Inventory',
    navInventorySub: 'SKUs & Warehouse',
    navHR: 'HR',
    navHRSub: 'Workforce & Retention',
    navRisk: 'Risk Center',
    navRiskSub: 'Threat Matrix',
    navAlerts: 'Alerts',
    navAlertsSub: 'Early Warnings',
    navAgents: 'AI Agents',
    navAgentsSub: '11 Autonomous Bots',
    navReports: 'Reports',
    navReportsSub: 'Board Exports',
    navAssistant: 'AI Assistant',
    navAssistantSub: 'Executive Copilot',
    navSettings: 'Settings',
    navSettingsSub: 'Thresholds & Logo',
    navFlow: 'User Flow',
    navFlowSub: 'System Journey',
    signOut: 'Sign out',
    kpiRiskScore: 'Company risk score',
    kpiActiveAlerts: 'Active alerts',
    kpiMarketsMonitored: 'Markets monitored',
    kpiForecastAcc: 'Forecast accuracy',
    thisWeek: '▲ +6 pts this week',
    afterAiActions: '▼ Reduced after AI actions',
    criticalCount: '4 critical alerts',
    highRiskCount: 'high risk markets',
    aiChiefTag: '✦ CHIEF AI AGENT · EXECUTIVE RECOMMENDATION',
    reviewActions: 'Review actions',
    viewRiskCenter: 'View risk center',
    spatial3DTitle: '3D Spatial Risk & Revenue Architecture',
    spatial3DSub: 'Drag 360° or zoom to inspect global risk arcs & 3D revenue towers',
    modeGlobe: '3D Risk Globe',
    modeTowers: '3D Revenue Towers',
    modePillars: '3D Health Pillars',
    modeHR: '3D HR & Workforce',
    legendActual: 'Actual Revenue',
    legendAiForecast: 'AI Forecast',
    legendHighRisk: 'High Risk',
    legendWatch: 'Watch',
    legendHealthy: 'Healthy',
    webglHudTag: '3D WEBGL LIVE',
    deptHealthTitle: 'Department health',
    deptHealthSub: 'Click any department to open its live dashboard',
    marketsMonitoredTitle: 'Markets monitored · real-time risk matrix',
    colMarket: 'Market / Region',
    colRiskScore: 'Risk score',
    colChange: 'Change',
    colStatus: 'Status',
    statusHigh: 'High risk',
    statusWatch: 'Watch',
    statusHealthy: 'Healthy',
    approveAction: 'Approve action',
    actionApproved: 'Action approved',
    allFilter: 'All',
    infoFilter: 'Info',
    inspectBtn: 'Inspect →',
    orchestratorTitle: '3D Central Orchestrator & Message Bus',
    orchestratorSub: 'Agents exchange data in real time through a central Orchestrator and a Message Bus.',
    messageBusActive: 'MESSAGE BUS ACTIVE',
    agentActiveBadge: 'Active',
    rbacBannerTag: 'ROLE-BASED ACCESS CONTROL (RBAC)',
    genReportTitle: 'Generate new report',
    departmentLbl: 'Department',
    periodLbl: 'Period',
    formatLbl: 'Format',
    downloadCol: 'Download',
    generateBtn: 'Generate report',
    allDepts: 'All departments',
    last30Days: 'Last 30 days',
    lastQuarter: 'Last Quarter (Q4)',
    last12Months: 'Last 12 months',
    adminView: 'Admin View',
    salesMgrView: 'Sales Manager View',
    rbacAdminNote: 'Viewing as Admin · all departments — Admin sees every department. Each manager only sees the reports of their own department.',
    rbacMgrNote: 'Viewing as Sales Manager · Sales reports only — Reports are personal: you only see and generate reports for your own department.',
    statusReady: 'Ready',
    statusGenerating: 'Generating',
    chatPlaceholder: 'Ask about risks, sales, cash, Elsewedy SKUs or stock…',
    sendBtn: 'Send',
    riskThresholds: 'Risk thresholds (live)',
    highRiskAbove: 'High risk above',
    watchAbove: 'Watch above',
    notifications: 'Notifications',
    emailAlerts: 'Email alerts',
    criticalAlerts: 'Critical alerts (instant)',
    weeklyReport: 'Weekly report',
    preferences: 'Preferences & Company Logo',
    companyLogoLbl: 'Company Logo (Sidebar & Dashboard Background)',
    uploadLogoBtn: 'Upload Custom Logo',
    resetLogoBtn: 'Reset Default Logo',
    languageLbl: 'Language · اللغة',
    themeLbl: 'Theme',
    lightLbl: 'Light',
    darkLbl: 'Dark',
    fontSizeLbl: 'Font size',
    timeZoneLbl: 'Time zone',
    timeZoneVal: '(UTC+2) Cairo',
    reportsAccessLbl: 'Reports access',
    flowTitle: 'User Flow — From the welcome screen to a decision, in a few clicks',
    flowSub: 'Risky markets are highlighted in red (high risk) or amber (watch) on every screen. Click any step to jump to it.',
    stepWord: 'STEP',
    simTitle: 'QuadraMind ELSEWEDY AI Live What-If Simulator',
    simSub: 'Adjust AI levers to dynamically update 3D towers & revenue forecasts',
    aiDemandBoost: 'AI Demand Acceleration',
    dynamicPricing: 'Dynamic Pricing Optimization',
    simProjectedLift: 'Projected Revenue Lift',
    addSkuBtn: '+ Add Product',
    restockBtn: 'Restock PO',
    skuMatrixTitle: 'Live Product & Franchise Matrix',
    colProduct: 'Product / Franchise',
    colCategory: 'Category',
    colActualRev: 'Actual Rev',
    colAiForecast: 'AI Forecast',
    colStock: 'Stock & Action',
    modalProductPh: 'e.g. Elsewedy XLPE Power Cable 33kV',
    catCables: 'Cables',
    catTransformers: 'Transformers',
    catMeters: 'Meters',
    cancelBtn: 'Cancel',
    saveBtn: 'Save',
    auditLogTitle: 'Live Executive Execution Log',
    auditLogEmpty: 'System initialized. Ready for executive approvals, restocks & simulations.',
  },
  ar: {
    brandName: 'كوادرا مايند السويدي AI',
    brandTagline: 'الحارس المؤسسي الذكي',
    systemOnline: 'النظام متصل نشط',
    spatial3DBadge: 'ذكاء مكاني 3D',
    liveWebglBadge: 'محرك 3D مباشر',
    welcomeEyebrow: '— مرحباً بك في —',
    welcomeSub:
      'الحارس الذكي الذي يراقب أعمالك على مدار الساعة، ويكتشف المخاطر قبل حدوثها ويوصي بأفضل قرار.',
    signInToDash: 'تسجيل الدخول للوحة التحكم',
    createAccount: 'إنشاء حساب جديد',
    signIn: 'تسجيل الدخول',
    backWelcome: 'العودة للشاشة الرئيسية ←',
    pillAgents: '11 وكيل ذكاء اصطناعي',
    pillMonitor: 'مراقبة لحظية 24/7',
    pillAlerts: 'تنبيهات الإنذار المبكر',
    authPitchTitleSignIn: 'أحد عشر وكيلاً ذكياً يراقبون مؤسستك لحظة بلحظة.',
    authPitchTitleSignUp: 'أنشئ حسابك التنفيذي وابدأ إدارة مؤسستك بتقنية 3D.',
    authPitchSub:
      'بيانات المبيعات والمالية والمخزون والموارد البشرية في منصة واحدة، مع تحذيرات استباقية تصل قبل وقوع الأزمة.',
    authSubSignIn: 'مرحباً بعودتك. سجل الدخول بحسابك التنفيذي المسجل.',
    authSubSignUp: 'أنشئ ملفك الشخصي وحدد مساحة عمل الشركة خلال ثوانٍ.',
    signInP1: 'استخدم البريد الإلكتروني وكلمة المرور اللذين سجّلت بهما.',
    signInP2: 'تعود مباشرة إلى مساحة عملك والوكلاء الأذكياء الـ 11.',
    signInP3: 'مسجّل على هذا الجهاز؟ اضغط على حسابك لتشغيله بنقرة واحدة.',
    signUpP1: 'أدخل اسمك وبريد العمل وكلمة مرور.',
    signUpP2: 'يُحفظ ملفك على هذا الجهاز وتُفتح مساحة السويدي بالبيانات الحية فوراً.',
    signUpP3: 'في المرة القادمة استخدم تسجيل الدخول بنفس البريد.',
    companyOptional: 'اختياري — اتركه فارغاً لاستخدام مساحة عمل السويدي.',
    fullName: 'الاسم بالكامل',
    fullNamePh: 'اكتب اسمك بالكامل',
    companyName: 'اسم الشركة / العميل',
    companyNamePh: 'مثال: السويدي إليكتريك',
    workspacePreset: 'نوع مساحة العمل المؤسسية',
    presetElsewedy: 'شركة السويدي إليكتريك (بيانات حية متكاملة)',
    exitHomeBtn: 'الخروج للصفحة الرئيسية',
    workEmail: 'البريد الإلكتروني للعمل',
    password: 'كلمة المرور',
    haveAccount: 'لديك حساب بالفعل؟',
    noAccount: 'مستخدم جديد؟',
    savedAccountsQuick: 'الحسابات المسجلة (اضغط للدخول الفوري):',
    errFillAll: 'يرجى إدخال جميع البيانات المطلوبة للمتابعة.',
    errInvalidLogin: 'الحساب غير مسجل. يرجى إنشاء حساب جديد أولاً.',
    liveAgentsOnline: 'مباشر · جميع الوكلاء الـ 11 متصلون',
    navOverview: 'نظرة عامة',
    navOverviewSub: 'المركز التنفيذي 3D',
    navSales: 'المبيعات',
    navSalesSub: 'الإيرادات والطلبات',
    navFinance: 'المالية',
    navFinanceSub: 'النقدية والمستحقات',
    navInventory: 'المخزون',
    navInventorySub: 'الأصناف والمستودعات',
    navHR: 'الموارد البشرية',
    navHRSub: 'القوى العاملة والاستبقاء',
    navRisk: 'مركز المخاطر',
    navRiskSub: 'مصفوفة التهديدات',
    navAlerts: 'التنبيهات',
    navAlertsSub: 'الإنذار المبكر',
    navAgents: 'وكلاء الذكاء الاصطناعي',
    navAgentsSub: '11 وكيلاً ذكياً',
    navReports: 'التقارير',
    navReportsSub: 'تقارير الإدارة',
    navAssistant: 'المساعد الذكي',
    navAssistantSub: 'المستشار الفوري',
    navSettings: 'الإعدادات',
    navSettingsSub: 'الحدود وشعار الشركة',
    navFlow: 'مسار النظام',
    navFlowSub: 'رحلة اتخاذ القرار',
    signOut: 'تسجيل الخروج',
    kpiRiskScore: 'مؤشر مخاطر الشركة',
    kpiActiveAlerts: 'التنبيهات النشطة',
    kpiMarketsMonitored: 'الأسواق المراقبة',
    kpiForecastAcc: 'دقة التنبؤ الذكي',
    thisWeek: '▲ +6 نقاط هذا الأسبوع',
    afterAiActions: '▼ انخفض بعد اعتماد قرارات AI',
    criticalCount: '4 تنبيهات حرجة',
    highRiskCount: 'أسواق عالية المخاطر',
    aiChiefTag: '✦ الوكيل الذكي الرئيسي · التوصية التنفيذية',
    reviewActions: 'مراجعة القرارات',
    viewRiskCenter: 'عرض مركز المخاطر',
    spatial3DTitle: 'العرض ثلاثي الأبعاد للمخاطر والإيرادات (3D)',
    spatial3DSub: 'اسحب 360° أو قرّب العرض لاستكشاف الكرة الأرضية وأبراج إيرادات المنتجات',
    modeGlobe: 'كرة المخاطر 3D',
    modeTowers: 'أبراج الإيرادات 3D',
    modePillars: 'أعمدة صحة الأقسام 3D',
    modeHR: 'مؤشرات الموارد البشرية 3D',
    legendActual: 'الإيراد الفعلي',
    legendAiForecast: 'توقع AI',
    legendHighRisk: 'مخاطر عالية',
    legendWatch: 'مراقبة',
    legendHealthy: 'مستقر',
    webglHudTag: 'محرك 3D مباشر',
    deptHealthTitle: 'صحة الأقسام التشغيلية',
    deptHealthSub: 'اضغط على أي قسم لفتح لوحة التحكم التفصيلية الخاصة به',
    marketsMonitoredTitle: 'الأسواق العالمية المراقبة · مصفوفة المخاطر اللحظية',
    colMarket: 'السوق / المنطقة',
    colRiskScore: 'درجة المخاطرة',
    colChange: 'التغير',
    colStatus: 'الحالة',
    statusHigh: 'مخاطر عالية',
    statusWatch: 'تحت المراقبة',
    statusHealthy: 'مستقر',
    approveAction: 'اعتماد القرار',
    actionApproved: 'تم اعتماد القرار',
    allFilter: 'الكل',
    infoFilter: 'معلومات',
    inspectBtn: 'فحص التفاصيل ←',
    orchestratorTitle: 'المنسق المركزي وناقل البيانات ثلاثي الأبعاد (3D)',
    orchestratorSub: 'تتبادل الوكلاء البيانات في الوقت الفعلي عبر المنسق المركزي وناقل الرسائل.',
    messageBusActive: 'ناقل الرسائل نشط',
    agentActiveBadge: 'نشط',
    rbacBannerTag: 'التحكم في الوصول حسب الصلاحية (RBAC)',
    genReportTitle: 'إنشاء تقرير تنفيذي جديد',
    departmentLbl: 'القسم',
    periodLbl: 'الفترة الزمنية',
    formatLbl: 'صيغة الملف',
    downloadCol: 'تحميل',
    generateBtn: 'إنشاء التقرير الآن',
    allDepts: 'جميع الأقسام',
    last30Days: 'آخر 30 يوماً',
    lastQuarter: 'الربع الرابع (Q4)',
    last12Months: 'آخر 12 شهراً',
    adminView: 'صلاحية المدير العام (Admin)',
    salesMgrView: 'صلاحية مدير المبيعات',
    rbacAdminNote: 'عرض بصلاحية المدير العام · جميع الأقسام — يرى المدير العام تقارير كل الأقسام، بينما يرى كل مدير تقارير قسمه فقط.',
    rbacMgrNote: 'عرض بصلاحية مدير المبيعات · تقارير المبيعات فقط — التقارير مخصصة حسب الصلاحية لقسمك فقط.',
    statusReady: 'جاهز',
    statusGenerating: 'قيد التجهيز',
    chatPlaceholder: 'اسأل المساعد الذكي عن المخاطر، المبيعات، التدفق النقدي، أو منتجات السويدي…',
    sendBtn: 'إرسال',
    riskThresholds: 'حدود تصنيف المخاطر (تفاعلي)',
    highRiskAbove: 'مخاطر عالية أعلى من',
    watchAbove: 'تحت المراقبة أعلى من',
    notifications: 'إعدادات الإشعارات',
    emailAlerts: 'تنبيهات البريد الإلكتروني',
    criticalAlerts: 'التنبيهات الحرجة الفورية',
    weeklyReport: 'التقرير التنفيذي الأسبوعي',
    preferences: 'التفضيلات وشعار الشركة',
    companyLogoLbl: 'شعار الشركة (في القائمة وخلفية لوحة التحكم)',
    uploadLogoBtn: 'رفع شعار الشركة الخاص بك',
    resetLogoBtn: 'استعادة الشعار الافتراضي',
    languageLbl: 'اللغة · Language',
    themeLbl: 'مظهر الواجهة',
    lightLbl: 'نهاري (Light)',
    darkLbl: 'ليلي (Dark)',
    fontSizeLbl: 'حجم الخط',
    timeZoneLbl: 'المنطقة الزمنية',
    timeZoneVal: '(UTC+2) القاهرة',
    reportsAccessLbl: 'صلاحية الوصول للتقارير',
    flowTitle: 'مسار تجربة المستخدم — من شاشة الترحيب إلى اتخاذ القرار في خطوات معدودة',
    flowSub: 'يتم تمييز الأسواق عالية المخاطر بالأحمر وتحت المراقبة بالبرتقالي في جميع الشاشات. اضغط على أي خطوة للانتقال إليها.',
    stepWord: 'خطوة',
    simTitle: 'محاكي القرارات التفاعلي (QuadraMind ELSEWEDY What-If)',
    simSub: 'حرّك المؤشرات لتحديث أبراج الـ 3D وتوقعات الإيرادات لحظياً',
    aiDemandBoost: 'تسريع الطلب بالذكاء الاصطناعي',
    dynamicPricing: 'تحسين التسعير الديناميكي',
    simProjectedLift: 'الزيادة المتوقعة في الإيرادات',
    addSkuBtn: '+ إضافة منتج',
    restockBtn: 'توريد عاجل',
    skuMatrixTitle: 'مصفوفة المنتجات وخطوط الإنتاج الحية',
    colProduct: 'خط الإنتاج / المنتج',
    colCategory: 'الفئة',
    colActualRev: 'الإيراد الفعلي',
    colAiForecast: 'توقع الذكاء الاصطناعي',
    colStock: 'المخزون والإجراء',
    modalProductPh: 'مثال: كابل قوى السويدي XLPE 33 ك.ف',
    catCables: 'الكابلات',
    catTransformers: 'المحولات',
    catMeters: 'العدادات',
    cancelBtn: 'إلغاء',
    saveBtn: 'حفظ',
    switchClientTip: 'تبديل مساحة العمل (السويدي / العميل)',
    auditLogTitle: 'سجل التنفيذ الفعلي للقرارات الذكية',
    auditLogEmpty: 'النظام جاهز. قم باعتماد القرارات أو طلب توريد المخزون لتسجيل العمليات لحظياً.',
  },
};

// ==================== ACCOUNT-DRIVEN RISK & ALERT FIGURES ====================
// Every number in the Risk Center and Alerts screens is derived from the market's risk score,
// so different accounts (different scores) see different figures.
function marketFigures(id, score) {
  switch (id) {
    case 'na': return { r: Math.round(score * 0.2), o: Math.round(score * 0.92), s: Math.max(8, Math.round(40 - score * 0.24)), a: (score * 0.156).toFixed(1), d: Math.round(score * 0.46) };
    case 'gc': return { r: Math.round(score * 0.25), o: Math.round(score * 0.73), s: Math.max(8, Math.round(100 - score * 0.92)), d: Math.max(3, Math.round(Math.max(8, Math.round(100 - score * 0.92)) / 1.9)) };
    case 'la': return { r: Math.max(1, Math.round(score * 0.12)), o: Math.round(score * 0.655) };
    default: return { s: Math.round(score * 0.79), a: (score * 0.183).toFixed(1) };
  }
}
function riskSummary(id, score) {
  const f = marketFigures(id, score);
  if (id === 'na') return { en: `Revenue −${f.r}%, $${f.o}M overdue, cable & transformer stock critical (${f.s}%), attrition ${f.a}%`, ar: `تراجع الإيرادات −${f.r}%، مستحقات متأخرة $${f.o}M، مخزون حرج (${f.s}%)، وتسرب وظيفي ${f.a}%` };
  if (id === 'gc') return { en: `Sales −${f.r}%, $${f.o}M overdue receivables, transformer stock at ${f.s}%`, ar: `تراجع المبيعات −${f.r}%، مستحقات متأخرة $${f.o}M، ومخزون المحولات عند ${f.s}%` };
  if (id === 'la') return { en: `Sales −${f.r}% against forecast and $${f.o}M overdue invoices`, ar: `تراجع المبيعات −${f.r}% عن المستهدف ووجود فواتير متأخرة بقيمة $${f.o}M` };
  return { en: `Stock level at ${f.s}% and factory attrition at ${f.a}%`, ar: `مستوى المخزون عند ${f.s}% ومعدل دوران الموظفين ${f.a}%` };
}
function buildAlerts(markets, alertBase) {
  const sc = (id) => (markets.find((m) => m.id === id) || { score: 0 }).score;
  const sev = (id) => (sc(id) >= 80 ? 'High risk' : 'Watch');
  const na = marketFigures('na', sc('na'));
  const gc = marketFigures('gc', sc('gc'));
  const la = marketFigures('la', sc('la'));
  const ap = marketFigures('ap', sc('ap'));
  const text = {
    1: ['na', `West Africa: wholesale invoices ${na.d} days overdue ($${na.o}M)`, `غرب أفريقيا: فواتير الجملة متأخرة ${na.d} يوماً ($${na.o}M)`],
    2: ['gc', `East Africa: Elsewedy transformer stock at ${gc.s}%, stock-out in ${gc.d} days`, `شرق أفريقيا: مخزون محولات السويدي عند ${gc.s}% وسينفد خلال ${gc.d} يوماً`],
    3: ['na', `West Africa: factory & distribution attrition reached ${na.a}%`, `غرب أفريقيا: معدل ترك العمل في المصانع ومراكز التوزيع بلغ ${na.a}%`],
    4: ['la', `North Africa: sales down ${la.r}% against Q4 forecast`, `شمال أفريقيا: تراجع المبيعات ${la.r}% عن توقعات الربع الرابع`],
    5: ['ap', `Southern Africa: cable stock at ${ap.s}% and falling`, `الجنوب الأفريقي: مخزون الكابلات عند ${ap.s}% ويتراجع`],
  };
  return alertBase
    .map((a) => {
      const t = text[a.id];
      if (!t) return a; // info alerts stay as they are
      return sc(t[0]) >= 50 ? { ...a, severity: sev(t[0]), titleEn: t[1], titleAr: t[2] } : null;
    })
    .filter(Boolean);
}


// ==================== PER-ACCOUNT PERSONALISATION (every dashboard number) ====================
function scaleStr(str, f) {
  if (typeof str !== 'string') return str;
  if (str.includes('/5')) return str.replace(/\d\.\d/, (m) => Math.min(4.9, Math.max(3.2, parseFloat(m) * f)).toFixed(1));
  return str.replace(/(\d[\d,]*\.?\d*)/, (m) => {
    const dec = (m.split('.')[1] || '').length;
    const out = (parseFloat(m.replace(/,/g, '')) * f).toFixed(dec);
    return m.includes(',') ? Number(out).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) : out;
  });
}
function personalizeWorkspace(ws, h) {
  const pick = (i, range) => ((h >>> (i % 27)) % (range * 2 + 1)) - range; // -range..+range
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lvl = (score) => (score >= 80 ? 'High risk' : score >= 50 ? 'Watch' : 'Healthy');

  ws.deptHealth = ws.deptHealth.map((d, i) => ({ ...d, pct: clamp(d.pct + pick(i * 4 + 2, 8), 38, 97) }));
  ws.forecastAccuracy = `${(92.6 + (h % 9) * 0.3).toFixed(1)}%`;
  ws.skus = ws.skus.map((sk, i) => {
    const f = 1 + pick(i * 3 + 1, 12) / 100;
    const stockPct = clamp(sk.stockPct + pick(i * 5 + 3, 12), 6, 98);
    return { ...sk, actual: +(sk.actual * f).toFixed(1), forecast: +(sk.forecast * f).toFixed(1), stockPct, status: stockPct <= 30 ? 'High risk' : stockPct < 70 ? 'Watch' : 'Healthy' };
  });

  // KPIs, 12-month charts (scaled by the same factor as their headline KPI so they stay consistent)
  const deptOrder = ['sales', 'finance', 'inventory', 'hr'];
  deptOrder.forEach((key, di) => {
    const d = ws.departments[key];
    const factors = d.kpis.map((_, ki) => 1 + pick(di * 7 + ki * 3 + 1, 12) / 100);
    d.kpis = d.kpis.map((k, ki) => ({ ...k, valEn: scaleStr(k.valEn, factors[ki]), valAr: scaleStr(k.valAr, factors[ki]) }));
    let sf = key === 'finance' ? factors[1] : key === 'hr' ? factors[1] : key === 'inventory' ? 1 : factors[0];
    if (key === 'finance') sf = parseFloat(d.kpis[1].valEn.replace(/[^\d.]/g, '')) / d.series[d.series.length - 1];
    d.series = d.series.map((v) => (key === 'inventory' ? clamp(Math.round(v + pick(di + 9, 6)), 5, 98) : +(v * sf).toFixed(v < 20 ? 1 : 0)));
  });
  const fin = ws.departments.finance;
  const growth = 12 + (h % 15);
  fin.kpis[1] = { ...fin.kpis[1], deltaEn: `▲ +${growth}%`, deltaAr: `▲ +${growth}%` };

  // table rows follow each market's own risk score
  const byName = {};
  ws.marketsOverview.forEach((m) => (byName[m.en.replace(/ \(.*\)/, '')] = m.score));
  const score = (name) => byName[name] || 20;
  const sRevF = ws.departments.sales.kpis[0].valEn;
  const revFactor = 1 + pick(1, 12) / 100;
  ws.departments.sales.rows = ws.departments.sales.rows.map((r) => {
    const sc = score(r.marketEn);
    const chg = r.marketEn === 'West Africa' ? -Math.round(sc * 0.2) : r.marketEn === 'East Africa' ? -Math.round(sc * 0.25) : r.marketEn === 'North Africa' ? -Math.round(sc * 0.12) : parseInt(r.change, 10) + pick(r.marketEn.length, 2);
    return { ...r, val: scaleStr(r.val, revFactor), change: `${chg > 0 ? '+' : ''}${chg}%`, status: lvl(sc) };
  });
  ws.departments.finance.rows = ws.departments.finance.rows.map((r) => {
    const sc = score(r.marketEn);
    const f = { 'West Africa': [0.92, 0.46], 'East Africa': [0.73, 0.417], 'North Africa': [0.655, 0.207], 'Southern Africa': [0.42, 0.173] }[r.marketEn];
    if (!f) return { ...r, status: lvl(sc) };
    const o = Math.round(sc * f[0]); const dd = Math.round(sc * f[1]);
    return { ...r, valEn: `$${o}M overdue`, valAr: `$${o}M متأخرة`, changeEn: `+${dd} days`, changeAr: `+${dd} يوماً`, status: lvl(sc) };
  });
  ws.departments.inventory.rows = ws.departments.inventory.rows.map((r) => {
    const sc = score(r.marketEn);
    const st = { 'West Africa': marketFigures('na', sc).s, 'East Africa': marketFigures('gc', sc).s, 'North Africa': Math.round(sc * 0.95), 'Southern Africa': marketFigures('ap', sc).s, 'Gulf (GCC)': Math.round(100 - sc * 0.47) }[r.marketEn];
    return st == null ? r : { ...r, val: `${st}%`, change: `-${Math.max(1, Math.round((100 - st) / 2.4))}%`, status: st <= 30 ? 'High risk' : st < 70 ? 'Watch' : 'Healthy' };
  });
  ws.departments.hr.rows = ws.departments.hr.rows.map((r) => {
    const sc = score(r.marketEn);
    const a = { 'West Africa': sc * 0.156, 'East Africa': sc * 0.1536, 'Southern Africa': sc * 0.183, Egypt: sc * 0.324, 'Gulf (GCC)': sc * 0.241 }[r.marketEn];
    return a == null ? r : { ...r, val: `${a.toFixed(1)}%`, status: a >= 12 ? 'High risk' : a >= 6 ? 'Watch' : 'Healthy' };
  });

  // narrative texts that quote numbers
  const na = marketFigures('na', score('West Africa'));
  const gc = marketFigures('gc', score('East Africa'));
  const r1 = Math.min(na.r, gc.r); const r2 = Math.max(na.r, gc.r);
  const weakest = [...ws.deptHealth].sort((a, b) => a.pct - b.pct)[0];
  const sd = ws.departments;
  const fix = (str, pairs) => pairs.reduce((t, [a, b]) => t.replace(a, b), str);
  sd.inventory.insightEn = fix(sd.inventory.insightEn, [[/within \d+ days/, `within ${gc.d} days`]]);
  sd.inventory.insightAr = fix(sd.inventory.insightAr, [[/خلال \d+ يوماً/, `خلال ${gc.d} يوماً`]]);
  sd.hr.insightEn = fix(sd.hr.insightEn, [[/is [\d.]+%/, `is ${na.a}%`]]);
  sd.hr.insightAr = fix(sd.hr.insightAr, [[/بلغ معدل ترك العمل في غرب أفريقيا [\d.]+%/, `بلغ معدل ترك العمل في غرب أفريقيا ${na.a}%`]]);
  if (ws.isElsewedy) {
    ws.chiefInsight = {
      en: fix(ws.chiefInsight.en, [[/Finance is the weakest department \(\d+%\)/, `${weakest.en} is the weakest department (${weakest.pct}%)`]]),
      ar: fix(ws.chiefInsight.ar, [[/قسم المالية هو الأضعف \(\d+%\)/, `قسم ${weakest.ar} هو الأضعف (${weakest.pct}%)`]]),
    };
    sd.sales.insightEn = fix(sd.sales.insightEn, [[/\d+–\d+%/, `${r1}–${r2}%`]]);
    sd.sales.insightAr = fix(sd.sales.insightAr, [[/\d+–\d+%/, `${r1}–${r2}%`]]);
    sd.finance.insightEn = fix(sd.finance.insightEn, [[/grew \d+%/, `grew ${growth}%`]]);
    sd.finance.insightAr = fix(sd.finance.insightAr, [[/بنسبة \d+%/, `بنسبة ${growth}%`]]);
  } else {
    const fp = ws.deptHealth.find((d) => d.id === 'finance').pct;
    ws.chiefInsight = {
      en: fix(ws.chiefInsight.en, [[/Finance health stands at \d+%/, `Finance health stands at ${fp}%`]]),
      ar: fix(ws.chiefInsight.ar, [[/صحة القسم المالي \d+%/, `صحة القسم المالي ${fp}%`]]),
    };
  }
  return ws;
}

// ==================== MULTI-TENANT WORKSPACE BUILDER (ELSEWEDY VS DISTINCT CLIENT WORKSPACE) ====================
function buildWorkspaceData(workspaceType, customCompanyName, accountKey = '') {
  const isElsewedy = true; // every account sees the Elsewedy Electric workspace
  const companyEn = isElsewedy ? 'Elsewedy Electric' : customCompanyName;
  const companyAr = isElsewedy ? 'شركة السويدي إليكتريك' : customCompanyName;

  let seed = 0;
  for (let i = 0; i < companyEn.length; i++) seed += companyEn.charCodeAt(i);
  const mod = (seed % 17) + 1;

  // Each ACCOUNT gets its own (stable) risk profile, even when several accounts share the Elsewedy workspace
  let acctHash = 0;
  for (let i = 0; i < accountKey.length; i++) acctHash = (acctHash * 31 + accountKey.charCodeAt(i)) >>> 0;
  const mShift = (i) => (accountKey ? ((acctHash >>> (i * 3)) % 21) - 10 : 0); // -10 .. +10 per market
  const shiftMarkets = (list) =>
    list.map((m, i) => ({ ...m, score: Math.min(98, Math.max(8, m.score + mShift(i))) }));
  const adjusted = {};
  const getMarkets = (list) => (adjusted.v = adjusted.v || shiftMarkets(list));
  const meanShift = accountKey ? [0, 1, 2, 3, 4, 5].reduce((t, i) => t + mShift(i), 0) / 6 : 0;
  const riskShift = accountKey ? Math.round(meanShift * 1.2) + ((acctHash >>> 20) % 17) - 8 : 0;

  const ws = {
    companyEn,
    companyAr,
    isElsewedy,
    baseRiskScore: Math.min(70, Math.max(14, (isElsewedy ? 38 : 21 + (mod % 14)) + riskShift)),
    activeAlertsCount: 0, // filled below from the real alert list
    forecastAccuracy: isElsewedy ? '94.3%' : `${(93.6 + (mod % 4) * 0.6).toFixed(1)}%`,
    chiefInsight: {
      en: isElsewedy
        ? 'Two Elsewedy markets, West Africa and East Africa, show combined sales, cash and cable & transformer stock risk. Finance is the weakest department (64%). Actions are waiting for your approval.'
        : `For ${companyEn}, Egyptian operations lead growth (+14.6%), while West Africa B2B receivables require automated reminders. Finance health stands at ${72 + (mod % 9)}%.`,
      ar: isElsewedy
        ? 'يُظهر سوقا غرب أفريقيا وشرق أفريقيا لشركة السويدي مخاطر مركبة في المبيعات والتحصيل النقدي ومخزون الكابلات والمحولات. قسم المالية هو الأضعف (64%). توجد قرارات بانتظار اعتمادك.'
        : `بالنسبة لـ ${companyAr}، تتصدر العمليات المصرية النمو (+14.6%)، بينما تتطلب مستحقات غرب أفريقيا تذكيرات آلية. تبلغ صحة القسم المالي ${72 + (mod % 9)}%.`,
    },
    marketsOverview: getMarkets(isElsewedy
      ? [
          { id: 'na', en: 'West Africa', ar: 'غرب أفريقيا', score: 91, change: '+14' },
          { id: 'gc', en: 'East Africa', ar: 'شرق أفريقيا', score: 84, change: '+11' },
          { id: 'la', en: 'North Africa', ar: 'شمال أفريقيا', score: 58, change: '+6' },
          { id: 'ap', en: 'Southern Africa', ar: 'الجنوب الأفريقي', score: 52, change: '+4' },
          { id: 'eu', en: 'Egypt (HQ)', ar: 'مصر (المقر الرئيسي)', score: 21, change: '-2' },
          { id: 'me', en: 'Gulf (GCC)', ar: 'الخليج العربي', score: 17, change: '-1' },
        ]
      : [
          { id: 'na', en: 'West Africa', ar: 'غرب أفريقيا', score: 73 + (mod % 10), change: '+7' },
          { id: 'gc', en: 'East Africa', ar: 'شرق أفريقيا', score: 58 + (mod % 8), change: '+4' },
          { id: 'la', en: 'North Africa', ar: 'شمال أفريقيا', score: 41 + (mod % 7), change: '+2' },
          { id: 'ap', en: 'Southern Africa', ar: 'الجنوب الأفريقي', score: 35 + (mod % 6), change: '-2' },
          { id: 'eu', en: 'Egypt', ar: 'مصر', score: 18, change: '-5' },
          { id: 'me', en: 'Gulf (GCC)', ar: 'الخليج العربي', score: 14, change: '-4' },
        ]),
    deptHealth: isElsewedy
      ? [
          { id: 'sales', en: 'Sales', ar: 'المبيعات', pct: 82, color: '#10b981' },
          { id: 'finance', en: 'Finance', ar: 'المالية', pct: 64, color: '#f59e0b' },
          { id: 'inventory', en: 'Inventory', ar: 'المخزون', pct: 71, color: '#0ea5e9' },
          { id: 'hr', en: 'HR', ar: 'الموارد البشرية', pct: 77, color: '#a855f7' },
        ]
      : [
          { id: 'sales', en: 'Sales', ar: 'المبيعات', pct: 87 + (mod % 6), color: '#10b981' },
          { id: 'finance', en: 'Finance', ar: 'المالية', pct: 72 + (mod % 9), color: '#f59e0b' },
          { id: 'inventory', en: 'Inventory', ar: 'المخزون', pct: 80 + (mod % 7), color: '#0ea5e9' },
          { id: 'hr', en: 'HR', ar: 'الموارد البشرية', pct: 84 + (mod % 5), color: '#a855f7' },
        ],
    skus: isElsewedy
      ? [
          { id: 'ESW-CB01', nameEn: 'XLPE Power Cable 33kV', nameAr: 'كابل قوى XLPE جهد 33 ك.ف', catEn: 'Cables', catAr: 'الكابلات', actual: 82.4, forecast: 96.5, stockPct: 81, status: 'Healthy' },
          { id: 'ESW-TR26', nameEn: 'Distribution Transformer 1000kVA', nameAr: 'محول توزيع 1000 ك.ف.أ', catEn: 'Transformers', catAr: 'المحولات', actual: 68.5, forecast: 81.2, stockPct: 23, status: 'High risk' },
          { id: 'ESW-MT11', nameEn: 'Smart Energy Meter Gen-3', nameAr: 'عداد طاقة ذكي الجيل الثالث', catEn: 'Meters', catAr: 'العدادات', actual: 61.9, forecast: 72.8, stockPct: 90, status: 'Healthy' },
          { id: 'ESW-AC26', nameEn: 'ACSR Aluminum Conductor', nameAr: 'موصل ألومنيوم ACSR', catEn: 'Cables', catAr: 'الكابلات', actual: 54.8, forecast: 65.4, stockPct: 18, status: 'High risk' },
          { id: 'ESW-LV04', nameEn: 'LV Building Wire 2.5mm', nameAr: 'سلك مباني جهد منخفض 2.5 مم', catEn: 'Cables', catAr: 'الكابلات', actual: 43.2, forecast: 53.0, stockPct: 92, status: 'Healthy' },
          { id: 'ESW-SW09', nameEn: 'MV Switchgear 24kV', nameAr: 'لوحات توزيع جهد متوسط 24 ك.ف', catEn: 'Switchgear', catAr: 'لوحات التوزيع', actual: 33.6, forecast: 41.5, stockPct: 97, status: 'Healthy' },
        ]
      : [
          { id: `CL-${101 + mod}`, nameEn: `${companyEn} Core Suite`, nameAr: `منظومة ${companyAr} الأساسية`, catEn: 'Enterprise', catAr: 'مؤسسي', actual: 42.0 + mod, forecast: 51.5 + mod, stockPct: 94, status: 'Healthy' },
          { id: `CL-${204 + mod}`, nameEn: `${companyEn} Pro Cloud`, nameAr: `سحابة ${companyAr} المتقدمة`, catEn: 'Digital', catAr: 'رقمي', actual: 34.5 + mod, forecast: 43.2 + mod, stockPct: 62, status: 'Watch' },
          { id: `CL-${309 + mod}`, nameEn: `${companyEn} Commercial Connect`, nameAr: `حلول تجارية ${companyAr}`, catEn: 'Commercial', catAr: 'تجاري', actual: 28.1 + mod, forecast: 35.8 + mod, stockPct: 89, status: 'Healthy' },
          { id: `CL-${412 + mod}`, nameEn: `${companyEn} Logistics Hub`, nameAr: `مركز الإمداد ${companyAr}`, catEn: 'Operations', catAr: 'عمليات', actual: 21.4 + mod, forecast: 27.6 + mod, stockPct: 26, status: 'High risk' },
        ],
    departments: {
      sales: {
        titleEn: `${companyEn} — Sales Dashboard`,
        titleAr: `${companyAr} — لوحة تحكم المبيعات`,
        kpis: isElsewedy
          ? [
              { labelEn: 'Revenue', labelAr: 'إجمالي الإيرادات', valEn: '$2.48B', valAr: '$2.48B', deltaEn: '▲ +8.2%', deltaAr: '▲ +8.2%', tone: 'up' },
              { labelEn: 'Orders', labelAr: 'الطلبات المنفذة', valEn: '31.2M', valAr: '31.2M', deltaEn: '▲ +5.1%', deltaAr: '▲ +5.1%', tone: 'up' },
              { labelEn: 'Conversion', labelAr: 'معدل التحويل', valEn: '3.9%', valAr: '3.9%', deltaEn: '▼ -0.6%', deltaAr: '▼ -0.6%', tone: 'warn' },
              { labelEn: 'Avg. order', labelAr: 'متوسط قيمة الطلب', valEn: '$79', valAr: '$79', deltaEn: '▲ +2.4%', deltaAr: '▲ +2.4%', tone: 'up' },
            ]
          : [
              { labelEn: 'Revenue', labelAr: 'إجمالي الإيرادات', valEn: `$${520 + mod * 18}M`, valAr: `$${520 + mod * 18}M`, deltaEn: '▲ +11.4%', deltaAr: '▲ +11.4%', tone: 'up' },
              { labelEn: 'Orders', labelAr: 'الطلبات المنفذة', valEn: `${(6.2 + mod * 0.3).toFixed(1)}M`, valAr: `${(6.2 + mod * 0.3).toFixed(1)}M`, deltaEn: '▲ +7.8%', deltaAr: '▲ +7.8%', tone: 'up' },
              { labelEn: 'Conversion', labelAr: 'معدل التحويل', valEn: '4.6%', valAr: '4.6%', deltaEn: '▲ +0.4%', deltaAr: '▲ +0.4%', tone: 'up' },
              { labelEn: 'Avg. order', labelAr: 'متوسط قيمة الطلب', valEn: `$${68 + mod}`, valAr: `$${68 + mod}`, deltaEn: '▲ +1.9%', deltaAr: '▲ +1.9%', tone: 'up' },
            ],
        chartTitleEn: 'Sales trend · last 12 months ($M)',
        chartTitleAr: 'اتجاه المبيعات · آخر 12 شهراً (مليون دولار)',
        series: isElsewedy
          ? [185, 192, 198, 204, 211, 207, 215, 221, 218, 209, 202, 214]
          : [38, 41, 43, 45, 47, 49, 52, 54, 53, 56, 59, 63],
        unitPrefix: '$',
        unitSuffix: 'M',
        agentTagEn: '✦ SALES AGENT · AI RECOMMENDATION',
        agentTagAr: '✦ وكيل المبيعات الذكي · التوصية التنفيذية',
        insightEn: isElsewedy
          ? 'West Africa and East Africa dropped 18–21% against forecast. Recommend a distributor incentive plan and a regional-director call this week.'
          : `West Africa enterprise renewals for ${companyEn} slowed by 9%. Recommend targeted Q4 volume incentives.`,
        insightAr: isElsewedy
          ? 'انخفضت مبيعات غرب أفريقيا وشرق أفريقيا بنسبة 18–21% عن المستهدف. نوصي بخطة حوافز للموزعين واجتماع عاجل مع المديرين الإقليميين هذا الأسبوع.'
          : `تباطأت تجديدات العقود في غرب أفريقيا لـ ${companyAr} بنسبة 9%. نوصي بتفعيل باقات حوافز الربع الرابع.`,
        tableTitleEn: 'Markets · sales status',
        tableTitleAr: 'الأسواق · حالة المبيعات',
        col2En: 'Revenue',
        col2Ar: 'الإيرادات',
        rows: [
          { marketEn: 'Egypt', marketAr: 'مصر', val: isElsewedy ? '$812M' : `$${190 + mod * 5}M`, change: '+9%', status: 'Healthy' },
          { marketEn: 'North Africa', marketAr: 'شمال أفريقيا', val: isElsewedy ? '$368M' : `$${74 + mod * 2}M`, change: '-7%', status: 'Watch' },
          { marketEn: 'West Africa', marketAr: 'غرب أفريقيا', val: isElsewedy ? '$498M' : `$${122 + mod * 4}M`, change: '-18%', status: 'High risk' },
          { marketEn: 'East Africa', marketAr: 'شرق أفريقيا', val: isElsewedy ? '$451M' : `$${88 + mod * 3}M`, change: '-21%', status: 'High risk' },
          { marketEn: 'Gulf (GCC)', marketAr: 'الخليج العربي', val: isElsewedy ? '$190M' : `$${46 + mod * 2}M`, change: '+4%', status: 'Healthy' },
        ],
      },
      finance: {
        titleEn: `${companyEn} — Finance Dashboard`,
        titleAr: `${companyAr} — لوحة تحكم المالية`,
        kpis: isElsewedy
          ? [
              { labelEn: 'Cash balance', labelAr: 'الرصيد النقدي', valEn: '$1.9B', valAr: '$1.9B', deltaEn: '▼ -3.4%', deltaAr: '▼ -3.4%', tone: 'warn' },
              { labelEn: 'Overdue invoices', labelAr: 'الفواتير المتأخرة', valEn: '$286M', valAr: '$286M', deltaEn: '▲ +22%', deltaAr: '▲ +22%', tone: 'bad' },
              { labelEn: 'Net margin', labelAr: 'صافي هامش الربح', valEn: '14.2%', valAr: '14.2%', deltaEn: '▲ +0.8%', deltaAr: '▲ +0.8%', tone: 'up' },
              { labelEn: 'Runway', labelAr: 'الكفاية النقدية', valEn: '9.4 mo', valAr: '9.4 شهر', deltaEn: '▼ -1.1 mo', deltaAr: '▼ -1.1 شهر', tone: 'warn' },
            ]
          : [
              { labelEn: 'Cash balance', labelAr: 'الرصيد النقدي', valEn: `$${390 + mod * 12}M`, valAr: `$${390 + mod * 12}M`, deltaEn: '▲ +2.4%', deltaAr: '▲ +2.4%', tone: 'up' },
              { labelEn: 'Overdue invoices', labelAr: 'الفواتير المتأخرة', valEn: `$${48 + mod * 2}M`, valAr: `$${48 + mod * 2}M`, deltaEn: '▲ +12%', deltaAr: '▲ +12%', tone: 'bad' },
              { labelEn: 'Net margin', labelAr: 'صافي هامش الربح', valEn: '16.5%', valAr: '16.5%', deltaEn: '▲ +1.1%', deltaAr: '▲ +1.1%', tone: 'up' },
              { labelEn: 'Runway', labelAr: 'الكفاية النقدية', valEn: '13.8 mo', valAr: '13.8 شهر', deltaEn: '▲ +0.6 mo', deltaAr: '▲ +0.6 شهر', tone: 'up' },
            ],
        chartTitleEn: 'Overdue receivables trend · last 12 months ($M)',
        chartTitleAr: 'اتجاه المستحقات المتأخرة · آخر 12 شهراً (مليون دولار)',
        series: [152, 158, 161, 165, 169, 174, 182, 196, 214, 238, 261, 286],
        unitPrefix: '$',
        unitSuffix: 'M',
        agentTagEn: '✦ FINANCE AGENT · AI RECOMMENDATION',
        agentTagAr: '✦ وكيل المالية الذكي · التوصية التنفيذية',
        insightEn:
          'Overdue receivables grew 22% in 30 days. Recommend payment reminders now and a credit-limit freeze for wholesale partners in the two high-risk markets.',
        insightAr:
          'ارتفعت المستحقات المتأخرة بنسبة 22% خلال 30 يوماً. نوصي بإرسال تذكيرات سداد فورية وتجميد الحد الائتماني لشركاء الجملة في السوقين عاليي المخاطر.',
        tableTitleEn: 'Markets · finance status',
        tableTitleAr: 'الأسواق · الوضع المالي',
        col2En: 'Exposure',
        col2Ar: 'المستحقات المتأخرة',
        rows: [
          { marketEn: 'West Africa', marketAr: 'غرب أفريقيا', valEn: '$84M overdue', valAr: '$84M متأخرة', changeEn: '+42 days', changeAr: '+42 يوماً', status: 'High risk' },
          { marketEn: 'East Africa', marketAr: 'شرق أفريقيا', valEn: '$61M overdue', valAr: '$61M متأخرة', changeEn: '+35 days', changeAr: '+35 يوماً', status: 'High risk' },
          { marketEn: 'North Africa', marketAr: 'شمال أفريقيا', valEn: '$38M overdue', valAr: '$38M متأخرة', changeEn: '+12 days', changeAr: '+12 يوماً', status: 'Watch' },
          { marketEn: 'Egypt', marketAr: 'مصر', valEn: '$0', valAr: '$0', changeEn: 'On time', changeAr: 'منتظم السداد', status: 'Healthy' },
          { marketEn: 'Southern Africa', marketAr: 'الجنوب الأفريقي', valEn: '$22M overdue', valAr: '$22M متأخرة', changeEn: '+9 days', changeAr: '+9 أيام', status: 'Watch' },
        ],
      },
      inventory: {
        titleEn: `${companyEn} — Inventory Dashboard`,
        titleAr: `${companyAr} — لوحة تحكم المخزون`,
        kpis: [
          { labelEn: 'SKUs tracked', labelAr: 'الأصناف المراقبة (SKU)', valEn: isElsewedy ? '38,450' : `${11200 + mod * 150}`, valAr: isElsewedy ? '38,450' : `${11200 + mod * 150}`, deltaEn: '▲ +120', deltaAr: '▲ +120 صنف', tone: 'info' },
          { labelEn: 'Stock-out risk', labelAr: 'خطر نفاد المخزون', valEn: isElsewedy ? '37' : `${11 + (mod % 6)}`, valAr: isElsewedy ? '37' : `${11 + (mod % 6)}`, deltaEn: '▲ +9', deltaAr: '▲ +9 أصناف', tone: 'bad' },
          { labelEn: 'Turnover', labelAr: 'معدل دوران المخزون', valEn: '6.1x', valAr: '6.1x', deltaEn: '▲ +0.3x', deltaAr: '▲ +0.3x', tone: 'up' },
          { labelEn: 'Excess stock', labelAr: 'المخزون الفائض', valEn: '$142M', valAr: '$142M', deltaEn: '▲ +5%', deltaAr: '▲ +5%', tone: 'warn' },
        ],
        chartTitleEn: 'Inventory stock level trend · last 12 months (%)',
        chartTitleAr: 'مستوى توفر المخزون · آخر 12 شهراً (%)',
        series: [84, 82, 79, 76, 74, 71, 68, 63, 58, 52, 47, 45],
        unitPrefix: '',
        unitSuffix: '%',
        agentTagEn: '✦ INVENTORY AGENT · AI RECOMMENDATION',
        agentTagAr: '✦ وكيل المخزون الذكي · التوصية التنفيذية',
        insightEn:
          'Cables and transformers will hit stock-out in two markets within 12 days. Recommend an early purchase order and a backup production line slot.',
        insightAr:
          'ستنفد الكابلات والمحولات في سوقين خلال 12 يوماً. نوصي بإصدار أمر شراء مبكر وحجز خط إنتاج احتياطي بالمصانع.',
        tableTitleEn: 'Markets · inventory status',
        tableTitleAr: 'الأسواق · حالة المخزون',
        col2En: 'Stock level',
        col2Ar: 'مستوى المخزون',
        rows: [
          { marketEn: 'Gulf (GCC)', marketAr: 'الخليج العربي', val: '92%', change: '+2%', status: 'Healthy' },
          { marketEn: 'Southern Africa', marketAr: 'الجنوب الأفريقي', val: '41%', change: '-19%', status: 'Watch' },
          { marketEn: 'West Africa', marketAr: 'غرب أفريقيا', val: '18%', change: '-34%', status: 'High risk' },
          { marketEn: 'North Africa', marketAr: 'شمال أفريقيا', val: '55%', change: '-8%', status: 'Watch' },
          { marketEn: 'East Africa', marketAr: 'شرق أفريقيا', val: '23%', change: '-27%', status: 'High risk' },
        ],
      },
      hr: {
        titleEn: `${companyEn} — HR Dashboard`,
        titleAr: `${companyAr} — لوحة تحكم الموارد البشرية`,
        kpis: [
          { labelEn: 'Headcount', labelAr: 'إجمالي القوى العاملة', valEn: isElsewedy ? '59,120' : `${16400 + mod * 240}`, valAr: isElsewedy ? '59,120' : `${16400 + mod * 240}`, deltaEn: '▲ +310', deltaAr: '▲ +310 موظف', tone: 'up' },
          { labelEn: 'Attrition', labelAr: 'معدل دوران الموظفين', valEn: '8.7%', valAr: '8.7%', deltaEn: '▲ +1.9%', deltaAr: '▲ +1.9%', tone: 'bad' },
          { labelEn: 'Satisfaction', labelAr: 'رضا الموظفين', valEn: '4.1/5', valAr: '4.1/5', deltaEn: '▼ -0.2', deltaAr: '▼ -0.2', tone: 'warn' },
          { labelEn: 'Open roles', labelAr: 'الوظائف الشاغرة', valEn: '420', valAr: '420', deltaEn: '▲ +38', deltaAr: '▲ +38 وظيفة', tone: 'info' },
        ],
        chartTitleEn: 'HR attrition trend · last 12 months (%)',
        chartTitleAr: 'معدل التسرب الوظيفي · آخر 12 شهراً (%)',
        series: [6.4, 6.6, 6.8, 7.0, 7.2, 7.5, 7.7, 8.0, 8.2, 8.4, 8.6, 8.7],
        unitPrefix: '',
        unitSuffix: '%',
        agentTagEn: '✦ HR AGENT · AI RECOMMENDATION',
        agentTagAr: '✦ وكيل الموارد البشرية · التوصية التنفيذية',
        insightEn:
          'Attrition in West Africa is 14.2%, mostly in factories and distribution centers. Recommend retention interviews and a salary-benchmark review.',
        insightAr:
          'بلغ معدل ترك العمل في غرب أفريقيا 14.2%، خاصة في المصانع ومراكز التوزيع. نوصي بمقابلات استبقاء الموظفين ومراجعة هيكل الرواتب.',
        tableTitleEn: 'Markets · HR status',
        tableTitleAr: 'الأسواق · حالة الموارد البشرية',
        col2En: 'Attrition',
        col2Ar: 'معدل التسرب',
        rows: [
          { marketEn: 'Gulf (GCC)', marketAr: 'الخليج العربي', val: '4.1%', change: '+0.3%', status: 'Healthy' },
          { marketEn: 'Egypt', marketAr: 'مصر', val: '6.8%', change: '+1.1%', status: 'Watch' },
          { marketEn: 'Southern Africa', marketAr: 'الجنوب الأفريقي', val: '9.5%', change: '+2.4%', status: 'Watch' },
          { marketEn: 'West Africa', marketAr: 'غرب أفريقيا', val: '14.2%', change: '+5.6%', status: 'High risk' },
          { marketEn: 'East Africa', marketAr: 'شرق أفريقيا', val: '12.9%', change: '+4.8%', status: 'High risk' },
        ],
      },
    },
  };
  if (accountKey) personalizeWorkspace(ws, acctHash);
  ws.alerts = buildAlerts(ws.marketsOverview, ALERTS_DATA);
  ws.activeAlertsCount = ws.alerts.filter((a) => a.severity !== 'Info').length;
  ws.criticalAlertsCount = ws.alerts.filter((a) => a.severity === 'High risk').length;
  return ws;
}

const RISK_ACTIONS_DATA = [
  {
    id: 'na',
    marketEn: 'West Africa',
    marketAr: 'غرب أفريقيا',
    level: 'High risk',
    score: 91,
    summaryEn: 'Revenue −18%, $84M overdue, cable & transformer stock critical (18%), attrition 14.2%',
    summaryAr: 'تراجع الإيرادات −18%، مستحقات متأخرة $84M، مخزون حرج (18%)، وتسرب وظيفي 14.2%',
    recEn: 'Recommended: Freeze credit limit and escalate to the regional director.',
    recAr: 'التوصية: تجميد الحد الائتماني وتصعيد الملف فوراً للمدير الإقليمي.',
    riskDrop: 6,
  },
  {
    id: 'gc',
    marketEn: 'East Africa',
    marketAr: 'شرق أفريقيا',
    level: 'High risk',
    score: 84,
    summaryEn: 'Sales −21%, $61M overdue receivables, transformer stock at 23%',
    summaryAr: 'تراجع المبيعات −21%، مستحقات متأخرة $61M، ومخزون المحولات عند 23%',
    recEn: 'Recommended: Schedule a payment plan and secure backup factory supply.',
    recAr: 'التوصية: جدولة خطة سداد وتأمين خط إنتاج احتياطي بالمصانع.',
    riskDrop: 5,
  },
  {
    id: 'la',
    marketEn: 'North Africa',
    marketAr: 'شمال أفريقيا',
    level: 'Watch',
    score: 58,
    summaryEn: 'Sales −7% against forecast and $38M overdue invoices',
    summaryAr: 'تراجع المبيعات −7% عن المستهدف ووجود فواتير متأخرة بقيمة $38M',
    recEn: 'Recommended: Send automated payment reminders and monitor weekly.',
    recAr: 'التوصية: إرسال تذكيرات سداد آلية والمراقبة الأسبوعية.',
    riskDrop: 3,
  },
  {
    id: 'ap',
    marketEn: 'Southern Africa',
    marketAr: 'الجنوب الأفريقي',
    level: 'Watch',
    score: 52,
    summaryEn: 'Stock level at 41% and factory attrition at 9.5%',
    summaryAr: 'مستوى المخزون عند 41% ومعدل دوران الموظفين 9.5%',
    recEn: 'Recommended: Review supplier SLA contract and factory workforce retention plan.',
    recAr: 'التوصية: مراجعة عقود الموردين وخطة استبقاء موظفي المصانع.',
    riskDrop: 2,
  },
];

const ALERTS_DATA = [
  {
    id: 1,
    severity: 'High risk',
    titleEn: 'West Africa: wholesale invoices 42 days overdue ($84M)',
    titleAr: 'غرب أفريقيا: فواتير الجملة متأخرة 42 يوماً ($84M)',
    agentEn: 'Finance Agent',
    agentAr: 'وكيل المالية',
    timeEn: '5 min ago',
    timeAr: 'منذ 5 دقائق',
    target: 'finance',
  },
  {
    id: 2,
    severity: 'High risk',
    titleEn: 'East Africa: Elsewedy transformer stock at 23%, stock-out in 12 days',
    titleAr: 'شرق أفريقيا: مخزون محولات السويدي عند 23% وسينفد خلال 12 يوماً',
    agentEn: 'Inventory Agent',
    agentAr: 'وكيل المخزون',
    timeEn: '18 min ago',
    timeAr: 'منذ 18 دقيقة',
    target: 'inventory',
  },
  {
    id: 3,
    severity: 'High risk',
    titleEn: 'West Africa: factory & distribution attrition reached 14.2%',
    titleAr: 'غرب أفريقيا: معدل ترك العمل في المصانع ومراكز التوزيع بلغ 14.2%',
    agentEn: 'HR Agent',
    agentAr: 'وكيل الموارد البشرية',
    timeEn: '1 h ago',
    timeAr: 'منذ ساعة',
    target: 'hr',
  },
  {
    id: 4,
    severity: 'Watch',
    titleEn: 'North Africa: sales down 7% against Q4 forecast',
    titleAr: 'شمال أفريقيا: انخفاض المبيعات بنسبة 7% عن توقعات الربع الرابع',
    agentEn: 'Sales Agent',
    agentAr: 'وكيل المبيعات',
    timeEn: '2 h ago',
    timeAr: 'منذ ساعتين',
    target: 'sales',
  },
  {
    id: 5,
    severity: 'Watch',
    titleEn: 'Southern Africa: cable stock at 41% and falling',
    titleAr: 'الجنوب الأفريقي: مخزون الكابلات عند 41% وفي انخفاض مستمر',
    agentEn: 'Inventory Agent',
    agentAr: 'وكيل المخزون',
    timeEn: '3 h ago',
    timeAr: 'منذ 3 ساعات',
    target: 'inventory',
  },
  {
    id: 6,
    severity: 'Info',
    titleEn: 'Weekly executive board report is ready for download',
    titleAr: 'التقرير التنفيذي الأسبوعي لمجلس الإدارة جاهز للتحميل',
    agentEn: 'Report Agent',
    agentAr: 'وكيل التقارير',
    timeEn: 'Today 8:00',
    timeAr: 'اليوم 8:00 ص',
    target: 'reports',
  },
];

const ELEVEN_AGENTS_DATA = [
  { nameEn: 'Chief AI Agent', nameAr: 'الوكيل الذكي الرئيسي', roleEn: 'Oversees and coordinates all 11 agents', roleAr: 'يشرف وينسق العمل بين جميع الوكلاء الـ 11', color: '#38bdf8', icon: Cpu },
  { nameEn: 'Finance Agent', nameAr: 'وكيل المالية', roleEn: 'Cash flow, runway and overdue receivables risk', roleAr: 'مراقبة التدفقات النقدية ومخاطر الفواتير المتأخرة', color: '#f59e0b', icon: Wallet },
  { nameEn: 'Sales Agent', nameAr: 'وكيل المبيعات', roleEn: 'Group revenue performance and forecast deviations', roleAr: 'تحليل أداء المبيعات العالمية وانحرافات المستهدف', color: '#10b981', icon: TrendingUp },
  { nameEn: 'Inventory Agent', nameAr: 'وكيل المخزون', roleEn: 'SKU stock levels and stock-out prevention', roleAr: 'مراقبة مستويات الأصناف ومنع نفاد المخزون', color: '#0ea5e9', icon: Package },
  { nameEn: 'HR Agent', nameAr: 'وكيل الموارد البشرية', roleEn: 'Workforce headcount and factory attrition tracking', roleAr: 'متابعة القوى العاملة ومعدلات التسرب الوظيفي', color: '#a855f7', icon: Users },
  { nameEn: 'Risk Analysis Agent', nameAr: 'وكيل تحليل المخاطر', roleEn: 'Scores and ranks detected cross-market risks', roleAr: 'تقييم وترتيب المخاطر المكتشفة عبر الأسواق', color: '#ef4444', icon: ShieldAlert },
  { nameEn: 'Forecast Agent', nameAr: 'وكيل التنبؤ الذكي', roleEn: 'Predicts demand trends and upcoming crises', roleAr: 'التنبؤ باتجاهات الطلب والأزمات المستقبلية', color: '#3b82f6', icon: Activity },
  { nameEn: 'Recommendation Agent', nameAr: 'وكيل التوصيات', roleEn: 'Synthesizes optimal executive decisions', roleAr: 'اقتراح أفضل القرارات التنفيذية القابلة للتنفيذ', color: '#14b8a6', icon: Target },
  { nameEn: 'Chat Assistant Agent', nameAr: 'وكيل المساعد المحادث', roleEn: 'Answers management queries in real time', roleAr: 'الإجابة الفورية على استفسارات الإدارة العليا', color: '#06b6d4', icon: MessageSquare },
  { nameEn: 'Alert & Notification Agent', nameAr: 'وكيل التنبيهات الفورية', roleEn: 'Dispatches instant early-warning alerts', roleAr: 'إرسال تنبيهات الإنذار المبكر لحظة بلحظة', color: '#f97316', icon: Bell },
  { nameEn: 'Report Generation Agent', nameAr: 'وكيل إعداد التقارير', roleEn: 'Builds automated PDF & Excel board reports', roleAr: 'إنشاء التقارير والرسوم البيانية التنفيذية آلياً', color: '#60a5fa', icon: FileText },
];

const INITIAL_ADMIN_REPORTS = [
  { nameEn: 'Weekly Executive Summary', nameAr: 'الملخص التنفيذي الأسبوعي', format: 'PDF', genEn: 'Today 8:00', genAr: 'اليوم 8:00 ص', status: 'Ready' },
  { nameEn: 'Monthly Sales Report', nameAr: 'تقرير المبيعات الشهري', format: 'Excel', genEn: 'Nov 1', genAr: '1 نوفمبر', status: 'Ready' },
  { nameEn: 'Cash & Receivables Report', nameAr: 'تقرير النقدية والمستحقات', format: 'PDF', genEn: 'Nov 1', genAr: '1 نوفمبر', status: 'Ready' },
  { nameEn: 'Inventory Forecast Q4', nameAr: 'توقعات المخزون للربع الرابع', format: 'PDF', genEn: 'Oct 28', genAr: '28 أكتوبر', status: 'Ready' },
  { nameEn: 'HR Attrition Analysis', nameAr: 'تحليل دوران الموظفين', format: 'Excel', genEn: 'Oct 25', genAr: '25 أكتوبر', status: 'Generating' },
];

const INITIAL_SALES_REPORTS = [
  { nameEn: 'Weekly Sales Summary', nameAr: 'ملخص المبيعات الأسبوعي', format: 'PDF', genEn: 'Today 8:00', genAr: 'اليوم 8:00 ص', status: 'Ready' },
  { nameEn: 'Monthly Sales Report', nameAr: 'تقرير المبيعات الشهري', format: 'Excel', genEn: 'Nov 1', genAr: '1 نوفمبر', status: 'Ready' },
  { nameEn: 'Market Sales Report', nameAr: 'تقرير مبيعات الأسواق', format: 'Excel', genEn: 'Oct 28', genAr: '28 أكتوبر', status: 'Ready' },
  { nameEn: 'Distributor Orders Forecast', nameAr: 'توقعات طلبات الموزعين', format: 'PDF', genEn: 'Oct 25', genAr: '25 أكتوبر', status: 'Generating' },
];

const FLOW_STEPS_DATA = [
  { step: '01', titleEn: 'Welcome', titleAr: 'شاشة الترحيب', descEn: 'Brand intro & 11 AI agents overview', descAr: 'مقدمة المنصة ونظرة على الـ 11 وكيلاً ذكياً', screen: 'welcome' },
  { step: '02', titleEn: 'Create account / Sign in', titleAr: 'إنشاء حساب / دخول', descEn: 'Register your profile & select workspace', descAr: 'إنشاء حساب جديد واختيار مساحة عمل الشركة', screen: 'signup' },
  { step: '03', titleEn: 'Executive Overview', titleAr: 'النظرة التنفيذية', descEn: 'Health & company risk score (38/100)', descAr: 'مؤشر صحة المؤسسة ودرجة المخاطرة العامة', screen: 'overview' },
  { step: '04', titleEn: 'Department Dashboard', titleAr: 'لوحات الأقسام', descEn: 'Sales · Finance · Inventory · HR', descAr: 'المبيعات · المالية · المخزون · الموارد البشرية', screen: 'sales' },
  { step: '05', titleEn: 'Risk Center', titleAr: 'مركز المخاطر', descEn: 'Markets by risk color (91 / 84 / 58 / 52)', descAr: 'تصنيف الأسواق بالألوان حسب درجة الخطورة', screen: 'risk' },
  { step: '06', titleEn: 'Alerts', titleAr: 'التنبيهات الفورية', descEn: 'Instant early-warning notifications', descAr: 'إشعارات الإنذار المبكر قبل وقوع الأزمة', screen: 'alerts' },
  { step: '07', titleEn: 'Approve action', titleAr: 'اعتماد القرار', descEn: 'Execute AI recommendation in 1 click', descAr: 'تنفيذ توصية الذكاء الاصطناعي بضغطة واحدة', screen: 'risk' },
  { step: '08', titleEn: 'Reports & Assistant', titleAr: 'التقارير والمساعد', descEn: 'Role-based reports · ask questions', descAr: 'تقارير مخصصة حسب الصلاحية ومساعد محادث', screen: 'assistant' },
];

// ==================== CUSTOM SVG QUADRAMIND HEXAGON EMBLEM ====================
function QuadraMindLogo({ size = 38, customSrc = null }) {
  if (customSrc) {
    return (
      <img
        src={customSrc}
        alt="Company Logo"
        style={{
          width: size,
          height: size,
          objectFit: 'contain',
          borderRadius: Math.max(8, size * 0.2),
          flexShrink: 0,
        }}
      />
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ flexShrink: 0 }}>
      <polygon
        points="50,4 92,27 92,73 50,96 8,73 8,27"
        fill="#0A193B"
        stroke="#38BDF8"
        strokeWidth="4"
      />
      <path d="M 27 46 A 24 24 0 0 1 46 27" stroke="#38BDF8" strokeWidth="7" strokeLinecap="round" />
      <path d="M 54 27 A 24 24 0 0 1 73 46" stroke="#3B82F6" strokeWidth="7" strokeLinecap="round" />
      <path d="M 46 73 A 24 24 0 0 1 27 54" stroke="#2563EB" strokeWidth="7" strokeLinecap="round" />
      <path d="M 73 54 A 24 24 0 0 1 54 73" stroke="#7DD3FC" strokeWidth="7" strokeLinecap="round" />
      <line x1="61" y1="61" x2="77" y2="77" stroke="#38BDF8" strokeWidth="8" strokeLinecap="round" />
      <circle cx="50" cy="50" r="12" stroke="#38BDF8" strokeWidth="2.2" strokeOpacity="0.65" />
      <circle cx="50" cy="50" r="5.5" fill="#38BDF8" />
    </svg>
  );
}

// ==================== 3D SCENE 1: HEXAGONAL GUARDIAN CORE (WELCOME + LIVE DASHBOARD BACKDROP) ====================
function GuardianCore3D({ isDashboardBackdrop = false, isStatic = false, elevatedHero = false, sideLayout = false, customLogoUrl = null }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(46, w / h, 0.1, 1000);
    camera.position.set(0, 0, isDashboardBackdrop ? 13.8 : 15.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.35));
    const cyanLight = new THREE.PointLight(0x38bdf8, 3.8, 45);
    cyanLight.position.set(5, 6, 8);
    scene.add(cyanLight);

    const blueLight = new THREE.PointLight(0x2563eb, 3.0, 45);
    blueLight.position.set(-6, -5, 6);
    scene.add(blueLight);

    const root = new THREE.Group();
    if (isDashboardBackdrop) {
      root.scale.set(1.16, 1.16, 1.16);
    } else if (elevatedHero) {
      root.position.y = 1.75;
      root.scale.set(0.86, 0.86, 0.86);
    }
    // Welcome page: on wide screens the 3D drawing sits in the LEFT half (text goes in the right half)
    let baseY = elevatedHero ? 1.75 : 0;
    scene.add(root);

    const hexGeo = new THREE.CylinderGeometry(2.15, 2.15, 0.65, 6);
    hexGeo.rotateX(Math.PI / 2);
    const hexMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f2557,
      metalness: 0.45,
      roughness: 0.16,
      transmission: 0.45,
      thickness: 1.2,
      clearcoat: 1,
    });
    root.add(new THREE.Mesh(hexGeo, hexMat));

    const hexEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(hexGeo),
      new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.9 })
    );
    root.add(hexEdges);

    let loadedTexture = null;

    if (customLogoUrl) {
      const loader = new THREE.TextureLoader();
      loadedTexture = loader.load(customLogoUrl, () => renderer.render(scene, camera));
      loadedTexture.colorSpace = THREE.SRGBColorSpace;
      const badgeMat = new THREE.MeshBasicMaterial({
        map: loadedTexture,
        transparent: true,
        side: THREE.DoubleSide,
      });
      const frontBadge = new THREE.Mesh(new THREE.CircleGeometry(1.45, 48), badgeMat);
      frontBadge.position.z = 0.36;
      root.add(frontBadge);

      const backBadge = new THREE.Mesh(new THREE.CircleGeometry(1.45, 48), badgeMat);
      backBadge.position.z = -0.36;
      backBadge.rotation.y = Math.PI;
      root.add(backBadge);
    } else {
      // Glowing 3D QuadraMind Q-Ring + Diagonal Q Tail + Center Core
      const qRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.15, 0.13, 20, 80),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
      );
      qRing.position.z = 0.4;
      root.add(qRing);

      const qTailGeo = new THREE.BoxGeometry(0.85, 0.18, 0.18);
      const qTail = new THREE.Mesh(
        qTailGeo,
        new THREE.MeshBasicMaterial({ color: 0x7dd3fc })
      );
      qTail.position.set(0.88, -0.88, 0.42);
      qTail.rotation.z = -Math.PI / 4;
      root.add(qTail);

      const coreDot = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 20, 20),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
      );
      coreDot.position.z = 0.42;
      root.add(coreDot);
    }

    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(3.4, 0.04, 16, 120),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55 })
    );
    ring1.rotation.x = 0.7;
    root.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(4.4, 0.034, 16, 120),
      new THREE.MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.4 })
    );
    ring2.rotation.y = 0.8;
    root.add(ring2);

    const agentsPivot = new THREE.Group();
    root.add(agentsPivot);
    const agentColors = [
      0x38bdf8, 0xf59e0b, 0x10b981, 0x0ea5e9, 0xa855f7, 0xef4444,
      0x3b82f6, 0x14b8a6, 0x06b6d4, 0xf97316, 0x7dd3fc,
    ];
    for (let i = 0; i < 11; i++) {
      const angle = (i / 11) * Math.PI * 2;
      const node = new THREE.Mesh(
        new THREE.SphereGeometry(0.17, 16, 16),
        new THREE.MeshBasicMaterial({ color: agentColors[i] })
      );
      node.position.set(Math.cos(angle) * 4.4, Math.sin(angle) * 3.2, Math.sin(angle * 2) * 1.4);
      agentsPivot.add(node);
    }

    const syncSize = () => {
      if (!container) return;
      const nw = container.clientWidth || window.innerWidth;
      const nh = container.clientHeight || window.innerHeight;
      if (nw > 0 && nh > 0) {
        camera.aspect = nw / nh;
        const slotEl = sideLayout ? document.querySelector('.auth-logo-slot') : null;
        if (sideLayout && slotEl) {
          // centre the logo inside its slot (left column) and size it to fill that slot clearly
          const r = slotEl.getBoundingClientRect();
          const cx = r.left + r.width / 2;
          const cy = r.top + r.height / 2;
          camera.setViewOffset(nw, nh, nw / 2 - cx, nh / 2 - cy, nw, nh);
          const visibleUnits = 2 * 15.2 * Math.tan((46 / 2) * Math.PI / 180);
          const targetUnits = (Math.min(r.width, r.height) * 0.98) * visibleUnits / nh;
          root.scale.setScalar(Math.max(0.45, Math.min(1.3, targetUnits / 9.2)));
          baseY = 0;
        } else if ((elevatedHero || isStatic) && window.innerWidth > 960) {
          // shift the picture so the logo is centred in the left half of the screen
          camera.setViewOffset(nw, nh, nw * 0.25 + (isStatic && !elevatedHero ? 110 : 0), 0, nw, nh);
          baseY = 0;
        } else {
          camera.clearViewOffset();
          baseY = elevatedHero ? 1.75 : 0;
        }
        root.position.y = baseY;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
        if (isStatic) renderer.render(scene, camera);
      }
    };

    syncSize();
    const settleTimer = setTimeout(syncSize, 200);
    const resizeObs = new ResizeObserver(() => syncSize());
    resizeObs.observe(container);
    window.addEventListener('resize', syncSize);

    let animId;
    if (isStatic) {
      root.rotation.set(0.08, -0.18, 0);
      renderer.render(scene, camera);
    } else {
      const clock = new THREE.Clock();
      const animate = () => {
        const t = clock.getElapsedTime();
        root.rotation.y = Math.sin(t * 0.45) * 0.42;
        root.rotation.x = Math.cos(t * 0.35) * 0.18;
        root.position.y = baseY + Math.sin(t * 0.9) * 0.14;
        ring1.rotation.z = t * 0.34;
        ring2.rotation.x = -t * 0.26;
        agentsPivot.rotation.z = t * 0.24;
        renderer.render(scene, camera);
        animId = requestAnimationFrame(animate);
      };
      animate();
    }

    return () => {
      if (animId) cancelAnimationFrame(animId);
      clearTimeout(settleTimer);
      resizeObs.disconnect();
      window.removeEventListener('resize', syncSize);
      if (loadedTexture) loadedTexture.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isDashboardBackdrop, isStatic, elevatedHero, sideLayout, customLogoUrl]);

  return (
    <div
      ref={mountRef}
      className={isDashboardBackdrop ? 'dashboard-3d-canvas-wrap' : 'webgl-fullscreen'}
    />
  );
}

// ==================== 3D SCENE 2: COMPLETE EXECUTIVE 3D GLOBE + REVENUE TOWERS + DEPT PILLARS ====================
function ExecutiveSpatial3D({
  mode,
  markets,
  skus,
  aiBoost,
  deptHealth,
  departments,
  highThreshold,
  watchThreshold,
  zoomFactor,
  lang = 'en',
  onSelectDept,
}) {
  const mountRef = useRef(null);
  const labelRefs = useRef({});
  const hoveredDeptRef = useRef(null);
  const [hoveredDept, setHoveredDept] = useState(null);

  const propsRef = useRef({
    mode,
    markets,
    skus,
    aiBoost,
    deptHealth,
    highThreshold,
    watchThreshold,
    zoomFactor,
    onSelectDept,
  });

  useEffect(() => {
    propsRef.current = {
      mode,
      markets,
      skus,
      aiBoost,
      deptHealth,
      highThreshold,
      watchThreshold,
      zoomFactor,
      onSelectDept,
    };
  }, [mode, markets, skus, aiBoost, deptHealth, highThreshold, watchThreshold, zoomFactor, onSelectDept]);

  useEffect(() => {
    hoveredDeptRef.current = hoveredDept;
  }, [hoveredDept]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const w = container.clientWidth || 720;
    const h = container.clientHeight || 410;
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 200);
    camera.position.set(0, 2.7, 11.4);
    camera.lookAt(0, -0.1, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.35));
    const dir = new THREE.DirectionalLight(0xffffff, 2.0);
    dir.position.set(7, 12, 9);
    scene.add(dir);

    const rim = new THREE.PointLight(0x38bdf8, 2.2, 35);
    rim.position.set(-7, 4, -6);
    scene.add(rim);

    // ===== 1. COMPLETE 3D GLOBE WITH INTERACTIVE DEPARTMENT NODES (SALES, FINANCE, INVENTORY, HR) =====
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const radius = 2.35;
    globeGroup.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(radius, 40, 40),
        new THREE.MeshPhysicalMaterial({
          color: 0x0c214d,
          roughness: 0.2,
          metalness: 0.25,
          transparent: true,
          opacity: 0.94,
          clearcoat: 0.9,
        })
      )
    );
    globeGroup.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(radius * 1.012, 24, 24),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.26 })
      )
    );

    // Equator & Orbital Ring around Globe
    const eqRing = new THREE.Mesh(
      new THREE.TorusGeometry(radius * 1.24, 0.022, 16, 120),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45 })
    );
    eqRing.rotation.x = Math.PI / 2.25;
    globeGroup.add(eqRing);

    // 4 Core Operational Department Nodes anchored on the 3D Globe
    const deptGlobeSpecs = [
      { id: 'sales', lat: 0.48, lon: -0.58, hex: 0x10b981 },     // Emerald Green — Sales
      { id: 'finance', lat: 0.42, lon: 0.72, hex: 0xf59e0b },    // Amber Gold — Finance
      { id: 'inventory', lat: -0.42, lon: -0.82, hex: 0x0ea5e9 }, // Cyan Blue — Inventory
      { id: 'hr', lat: -0.34, lon: 0.64, hex: 0xa855f7 },        // Purple — HR
    ];

    const deptPositions = deptGlobeSpecs.map((spec) => ({
      ...spec,
      pos: new THREE.Vector3(
        Math.cos(spec.lat) * Math.cos(spec.lon) * radius,
        Math.sin(spec.lat) * radius,
        Math.cos(spec.lat) * Math.sin(spec.lon) * radius
      ),
    }));

    // Curved 3D Telemetry Arcs connecting all 4 Department Nodes around the Globe
    for (let i = 0; i < deptPositions.length; i++) {
      const a = deptPositions[i];
      const b = deptPositions[(i + 1) % deptPositions.length];
      const mid = a.pos.clone().add(b.pos).multiplyScalar(0.5).normalize().multiplyScalar(radius * 1.36);
      const curve = new THREE.QuadraticBezierCurve3(a.pos, mid, b.pos);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(36));
      const arcMat = new THREE.LineBasicMaterial({
        color: a.hex,
        transparent: true,
        opacity: 0.72,
      });
      globeGroup.add(new THREE.Line(arcGeo, arcMat));
    }

    const hitTargets = [];
    const beacons = deptPositions.map((item) => {
      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(0.19, 24, 24),
        new THREE.MeshStandardMaterial({
          color: item.hex,
          emissive: item.hex,
          emissiveIntensity: 0.55,
          roughness: 0.2,
        })
      );
      dot.position.copy(item.pos);
      dot.userData = { deptId: item.id };
      globeGroup.add(dot);

      // Generous invisible hit sphere for effortless raycast hover/click
      const hitMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.46, 16, 16),
        new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
      );
      hitMesh.position.copy(item.pos);
      hitMesh.userData = { deptId: item.id };
      globeGroup.add(hitMesh);
      hitTargets.push(hitMesh);

      const pulse = new THREE.Mesh(
        new THREE.RingGeometry(0.24, 0.41, 28),
        new THREE.MeshBasicMaterial({
          color: item.hex,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.85,
        })
      );
      pulse.position.copy(item.pos.clone().multiplyScalar(1.025));
      pulse.lookAt(0, 0, 0);
      globeGroup.add(pulse);

      return { id: item.id, hex: item.hex, dot, pulse, hitMesh };
    });

    // ===== 2. COMPLETE 3D REVENUE TOWERS (FULLY FRAMED, ZERO CLIPPING) =====
    const towersGroup = new THREE.Group();
    towersGroup.position.set(0, -1.75, 0);
    scene.add(towersGroup);

    const basePlate = new THREE.Mesh(
      new THREE.BoxGeometry(10.6, 0.14, 3.4),
      new THREE.MeshPhysicalMaterial({ color: 0x0b1d42, roughness: 0.3, metalness: 0.4, transparent: true, opacity: 0.85 })
    );
    basePlate.position.y = -0.08;
    towersGroup.add(basePlate);
    towersGroup.add(new THREE.GridHelper(10.6, 12, 0x38bdf8, 0x475569));

    const towerPairs = [];
    for (let i = 0; i < 6; i++) {
      const x = (i - 2.5) * 1.55;
      const actGeo = new THREE.BoxGeometry(0.48, 1, 0.48);
      actGeo.translate(0, 0.5, 0);
      const actBar = new THREE.Mesh(
        actGeo,
        new THREE.MeshPhysicalMaterial({ color: 0x2563eb, roughness: 0.18, clearcoat: 1 })
      );
      actBar.position.set(x - 0.27, 0, 0.24);
      towersGroup.add(actBar);

      const aiGeo = new THREE.BoxGeometry(0.48, 1, 0.48);
      aiGeo.translate(0, 0.5, 0);
      const aiBar = new THREE.Mesh(
        aiGeo,
        new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, roughness: 0.14, clearcoat: 1 })
      );
      aiBar.position.set(x + 0.27, 0, -0.24);
      towersGroup.add(aiBar);
      towerPairs.push({ actBar, aiBar });
    }

    // ===== 3. COMPLETE 3D DEPARTMENT HEALTH PILLARS =====
    const pillarsGroup = new THREE.Group();
    pillarsGroup.position.set(0, -1.7, 0);
    scene.add(pillarsGroup);
    pillarsGroup.add(new THREE.GridHelper(9.2, 10, 0x38bdf8, 0x475569));

    const pillarMeshes = deptHealth.map((dept, idx) => {
      const geo = new THREE.BoxGeometry(0.95, 1, 0.95);
      geo.translate(0, 0.5, 0);
      const mesh = new THREE.Mesh(
        geo,
        new THREE.MeshPhysicalMaterial({ color: dept.color, roughness: 0.18, clearcoat: 1 })
      );
      mesh.position.x = (idx - 1.5) * 1.85;
      mesh.userData = { deptId: dept.id };
      pillarsGroup.add(mesh);
      return mesh;
    });

    // ===== 4. COMPLETE 3D HR WORKFORCE & ATTRITION ARCHITECTURE =====
    const hrGroup = new THREE.Group();
    hrGroup.position.set(0, -1.7, 0);
    scene.add(hrGroup);
    hrGroup.add(new THREE.GridHelper(9.6, 10, 0xa855f7, 0x475569));

    const hrRegionsData = [
      { label: 'Gulf', attrition: 4.1, retention: 95.9, color: 0x10b981 },
      { label: 'Egypt', attrition: 6.8, retention: 93.2, color: 0xf59e0b },
      { label: 'S. Africa', attrition: 9.5, retention: 90.5, color: 0xf59e0b },
      { label: 'E. Africa', attrition: 12.9, retention: 87.1, color: 0xef4444 },
      { label: 'W. Africa', attrition: 14.2, retention: 85.8, color: 0xef4444 },
    ];

    const hrMeshes = hrRegionsData.map((reg, idx) => {
      const x = (idx - 2) * 1.75;
      const retGeo = new THREE.CylinderGeometry(0.36, 0.36, 1, 24);
      retGeo.translate(0, 0.5, 0);
      const retBar = new THREE.Mesh(
        retGeo,
        new THREE.MeshPhysicalMaterial({ color: 0xa855f7, roughness: 0.18, clearcoat: 1 })
      );
      retBar.position.set(x - 0.25, 0, 0.2);
      hrGroup.add(retBar);

      const attGeo = new THREE.BoxGeometry(0.46, 1, 0.46);
      attGeo.translate(0, 0.5, 0);
      const attBar = new THREE.Mesh(
        attGeo,
        new THREE.MeshPhysicalMaterial({ color: reg.color, roughness: 0.16, clearcoat: 1 })
      );
      attBar.position.set(x + 0.28, 0, -0.2);
      hrGroup.add(attBar);

      return { retBar, attBar, reg };
    });

    // Raycaster for real 3D hover & click on Sales, Finance, Inventory, HR nodes
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const dom = renderer.domElement;

    const getIntersectedDept = (clientX, clientY) => {
      const rect = dom.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);

      const curMode = propsRef.current.mode;
      if (curMode === 'globe') {
        const hits = raycaster.intersectObjects(hitTargets, false);
        return hits.length > 0 ? hits[0].object.userData.deptId : null;
      }
      if (curMode === 'pillars') {
        const hits = raycaster.intersectObjects(pillarMeshes, false);
        return hits.length > 0 ? hits[0].object.userData.deptId : null;
      }
      return null;
    };

    let yaw = 0.22;
    let dragging = false;
    let prevX = 0;
    let downX = 0;
    let downY = 0;

    const onDown = (e) => {
      dragging = true;
      prevX = e.clientX;
      downX = e.clientX;
      downY = e.clientY;
    };

    const onMove = (e) => {
      if (dragging) {
        yaw += (e.clientX - prevX) * 0.01;
        prevX = e.clientX;
        return;
      }
      const hitId = getIntersectedDept(e.clientX, e.clientY);
      dom.style.cursor = hitId ? 'pointer' : 'grab';
      if (hoveredDeptRef.current !== hitId) {
        hoveredDeptRef.current = hitId;
        setHoveredDept(hitId);
      }
    };

    const onUp = (e) => {
      if (dragging) {
        const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
        dragging = false;
        if (moved < 6) {
          const hitId = getIntersectedDept(e.clientX, e.clientY);
          if (hitId && propsRef.current.onSelectDept) {
            propsRef.current.onSelectDept(hitId);
          }
        }
      }
    };

    dom.addEventListener('pointerdown', onDown);
    dom.addEventListener('pointermove', onMove);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    const syncSize = () => {
      if (!container) return;
      const nw = container.clientWidth || 720;
      const nh = container.clientHeight || 410;
      if (nw > 0 && nh > 0) {
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      }
    };

    syncSize();
    const resizeObs = new ResizeObserver(() => syncSize());
    resizeObs.observe(container);
    window.addEventListener('resize', syncSize);

    let animId;
    let onScreen = true;
    const visObs = new IntersectionObserver(([en]) => {
      onScreen = en.isIntersecting;
      if (onScreen && !animId) animate();
    });
    visObs.observe(container);
    const clock = new THREE.Clock();
    const projVec = new THREE.Vector3();
    const dotTarget = new THREE.Vector3();

    const animate = () => {
      const t = clock.getElapsedTime();
      const {
        mode: curMode,
        skus: curSkus,
        aiBoost: curBoost,
        deptHealth: curDepts,
        zoomFactor: zf,
      } = propsRef.current;

      const aspect = camera.aspect || 1.5;
      const baseZ = curMode === 'towers' ? (aspect < 1.35 ? 13.6 : 11.4) : aspect < 1.35 ? 11.2 : 9.4;
      const targetZ = baseZ / (zf || 1);
      camera.position.z += (targetZ - camera.position.z) * 0.12;
      camera.lookAt(0, -0.15, 0);

      globeGroup.visible = curMode === 'globe';
      towersGroup.visible = curMode === 'towers';
      pillarsGroup.visible = curMode === 'pillars';
      hrGroup.visible = curMode === 'hr';

      if (!dragging && !hoveredDeptRef.current) {
        yaw += 0.0032;
      }
      globeGroup.rotation.y = yaw;
      towersGroup.rotation.y = Math.sin(yaw * 0.45) * 0.36;
      pillarsGroup.rotation.y = Math.sin(yaw * 0.5) * 0.4;
      hrGroup.rotation.y = Math.sin(yaw * 0.48) * 0.38;

      hrMeshes.forEach(({ retBar, attBar, reg }) => {
        const targetRet = (reg.retention / 100) * 3.1;
        const targetAtt = Math.min(3.4, (reg.attrition / 16) * 3.2);
        retBar.scale.y += (targetRet - retBar.scale.y) * 0.1;
        attBar.scale.y += (targetAtt - attBar.scale.y) * 0.1;
      });

      const cw = container.clientWidth || 720;
      const ch = container.clientHeight || 410;
      globeGroup.updateMatrixWorld();

      beacons.forEach((b, i) => {
        const isHovered = hoveredDeptRef.current === b.id;
        const targetDotScale = isHovered ? 1.48 : 1.0;
        b.dot.scale.lerp(dotTarget.setScalar(targetDotScale), 0.18);
        b.dot.material.emissiveIntensity = isHovered ? 1.2 : 0.55;

        const s = (isHovered ? 1.35 : 1) + Math.sin(t * 3.2 + i) * 0.24;
        b.pulse.scale.set(s, s, 1);

        // Project 3D node world coordinates onto 2D viewport to move interactive department tags
        const labelEl = labelRefs.current[b.id];
        if (labelEl) {
          if (curMode !== 'globe') {
            labelEl.style.opacity = '0';
            labelEl.style.pointerEvents = 'none';
          } else {
            b.dot.getWorldPosition(projVec);
            const isFront = projVec.z > -0.35;
            projVec.project(camera);
            const sx = (projVec.x * 0.5 + 0.5) * cw;
            const sy = (-projVec.y * 0.5 + 0.5) * ch;
            labelEl.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -135%)`;
            labelEl.style.opacity = isFront ? '1' : '0.45';
            labelEl.style.zIndex = isFront ? '4' : '2';
            labelEl.style.pointerEvents = 'auto';
          }
        }
      });

      towerPairs.forEach(({ actBar, aiBar }, idx) => {
        const item = curSkus[idx];
        if (!item) {
          actBar.visible = false;
          aiBar.visible = false;
          return;
        }
        actBar.visible = true;
        aiBar.visible = true;
        const targetAct = Math.min(3.5, Math.max(0.45, item.actual * 0.032));
        const targetAi = Math.min(4.1, Math.max(0.55, item.forecast * (1 + curBoost / 100) * 0.032));
        actBar.scale.y += (targetAct - actBar.scale.y) * 0.1;
        aiBar.scale.y += (targetAi - aiBar.scale.y) * 0.1;
      });

      curDepts.forEach((d, idx) => {
        if (pillarMeshes[idx]) {
          const isHov = hoveredDeptRef.current === d.id;
          const targetH = (d.pct / 100) * 3.4 * (isHov ? 1.08 : 1);
          pillarMeshes[idx].scale.y += (targetH - pillarMeshes[idx].scale.y) * 0.12;
        }
      });

      renderer.render(scene, camera);
      animId = onScreen ? requestAnimationFrame(animate) : 0;
    };
    animate();

    return () => {
      visObs.disconnect();
      cancelAnimationFrame(animId);
      resizeObs.disconnect();
      dom.removeEventListener('pointerdown', onDown);
      dom.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', syncSize);
      renderer.dispose();
      if (container.contains(dom)) container.removeChild(dom);
    };
  }, []);

  const activeHoverDept = hoveredDept ? deptHealth.find((d) => d.id === hoveredDept) : null;
  const activeHoverMeta = hoveredDept && departments ? departments[hoveredDept] : null;

  return (
    <div ref={mountRef} style={{ position: 'relative', width: '100%', height: '100%' }}>
      {/* Live 3D-Projected Interactive Department Pins (Sales, Finance, Inventory, HR) */}
      {deptHealth.map((dept) => {
        const isHov = hoveredDept === dept.id;
        return (
          <button
            key={dept.id}
            type="button"
            ref={(el) => {
              labelRefs.current[dept.id] = el;
            }}
            className={`globe-dept-pin ${isHov ? 'hovered' : ''}`}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              borderColor: dept.color,
              boxShadow: isHov ? `0 0 18px ${dept.color}88` : undefined,
            }}
            onMouseEnter={() => {
              hoveredDeptRef.current = dept.id;
              setHoveredDept(dept.id);
            }}
            onMouseLeave={() => {
              hoveredDeptRef.current = null;
              setHoveredDept(null);
            }}
            onClick={(e) => {
              e.stopPropagation();
              if (onSelectDept) onSelectDept(dept.id);
            }}
          >
            <span
              className="pin-dot"
              style={{ background: dept.color, boxShadow: `0 0 8px ${dept.color}` }}
            />
            <span>{lang === 'ar' ? dept.ar : dept.en}</span>
            <strong style={{ color: dept.color }}>{dept.pct}%</strong>
          </button>
        );
      })}

      {/* Live Hover Preview Card when pointing at any 3D Node */}
      {activeHoverDept && activeHoverMeta && (
        <div
          className="globe-hover-card"
          style={{ borderColor: activeHoverDept.color }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '4px' }}>
            <strong style={{ color: activeHoverDept.color, fontSize: '0.84rem' }}>
              {lang === 'ar' ? activeHoverDept.ar : activeHoverDept.en} • {activeHoverDept.pct}%
            </strong>
            <span style={{ fontSize: '0.7rem', color: 'var(--cyan-accent)', fontWeight: 700 }}>
              {lang === 'ar' ? 'اضغط للفتح ←' : 'Click to open →'}
            </span>
          </div>
          <div style={{ display: 'flex', gap: '12px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            {activeHoverMeta.kpis.slice(0, 2).map((k, idx) => (
              <span key={idx}>
                {lang === 'ar' ? k.labelAr : k.labelEn}:{' '}
                <strong style={{ color: 'var(--text-primary)' }}>
                  {lang === 'ar' ? k.valAr : k.valEn}
                </strong>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ==================== 3D SCENE 3: CENTRAL ORCHESTRATOR & 11 AI AGENTS BUS ====================
function AgentsOrchestrator3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const w = container.clientWidth || 900;
    const h = container.clientHeight || 310;
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 200);
    camera.position.set(0, 4.2, 10.5);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.3));
    const light = new THREE.PointLight(0x38bdf8, 2.8, 30);
    light.position.set(0, 5, 5);
    scene.add(light);

    const group = new THREE.Group();
    scene.add(group);

    const hub = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.18, 1),
      new THREE.MeshPhysicalMaterial({ color: 0x0ea5e9, metalness: 0.3, roughness: 0.15, clearcoat: 1 })
    );
    group.add(hub);

    const busRing = new THREE.Mesh(
      new THREE.TorusGeometry(3.8, 0.04, 16, 120),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.5 })
    );
    busRing.rotation.x = Math.PI / 2;
    group.add(busRing);

    ELEVEN_AGENTS_DATA.forEach((ag, idx) => {
      const angle = (idx / ELEVEN_AGENTS_DATA.length) * Math.PI * 2;
      const pos = new THREE.Vector3(Math.cos(angle) * 3.8, Math.sin(angle * 2) * 0.45, Math.sin(angle) * 3.8);

      const sat = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 20, 20),
        new THREE.MeshStandardMaterial({ color: ag.color, roughness: 0.25 })
      );
      sat.position.copy(pos);
      group.add(sat);

      const lineGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), pos]);
      group.add(
        new THREE.Line(
          lineGeo,
          new THREE.LineBasicMaterial({ color: ag.color, transparent: true, opacity: 0.45 })
        )
      );
    });

    const syncSize = () => {
      if (!container) return;
      const nw = container.clientWidth || 900;
      const nh = container.clientHeight || 310;
      if (nw > 0 && nh > 0) {
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      }
    };
    const resizeObs = new ResizeObserver(() => syncSize());
    resizeObs.observe(container);
    window.addEventListener('resize', syncSize);

    let animId;
    const clock = new THREE.Clock();
    let onScreen = true;
    const visObs = new IntersectionObserver(([en]) => {
      onScreen = en.isIntersecting;
      if (onScreen && !animId) animate();
    });
    visObs.observe(container);
    const animate = () => {
      const t = clock.getElapsedTime();
      hub.rotation.y = t * 0.6;
      group.rotation.y = t * 0.24;
      renderer.render(scene, camera);
      animId = onScreen ? requestAnimationFrame(animate) : 0;
    };
    animate();

    return () => {
      visObs.disconnect();
      cancelAnimationFrame(animId);
      resizeObs.disconnect();
      window.removeEventListener('resize', syncSize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} style={{ width: '100%', height: '100%' }} />;
}

// ==================== 12-MONTH INTERACTIVE SVG TREND CHART ====================
function TrendChart12M({ series, unitPrefix = '', unitSuffix = '', lang = 'en' }) {
  const monthsEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthsAr = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  const months = lang === 'ar' ? monthsAr : monthsEn;

  const [hoverIdx, setHoverIdx] = useState(series.length - 1);

  const min = Math.min(...series) * 0.9;
  const max = Math.max(...series) * 1.08;
  const W = 720;
  const H = 210;
  const padX = 34;
  const padY = 24;

  const pts = series.map((v, i) => ({
    x: padX + (i / (series.length - 1)) * (W - padX * 2),
    y: H - padY - ((v - min) / (max - min || 1)) * (H - padY * 2),
    val: v,
    month: months[i],
  }));

  const pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const active = pts[hoverIdx] || pts[pts.length - 1];

  return (
    <div style={{ position: 'relative', width: '100%', height: '225px' }}>
      <div
        style={{
          position: 'absolute',
          top: 4,
          right: 8,
          background: 'var(--bg-subtle)',
          border: '1px solid var(--border-color)',
          padding: '5px 12px',
          borderRadius: '10px',
          fontFamily: 'JetBrains Mono, Cairo',
          fontSize: '0.78rem',
          fontWeight: 700,
        }}
      >
        {active.month}:{' '}
        <span style={{ color: 'var(--cyan-accent)' }}>
          {unitPrefix}
          {active.val}
          {unitSuffix}
        </span>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: '100%', overflow: 'visible' }}>
        <defs>
          <linearGradient id="qmArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[0.25, 0.5, 0.75, 1].map((g, idx) => {
          const gy = H - padY - g * (H - padY * 2);
          return (
            <line
              key={idx}
              x1={padX}
              y1={gy}
              x2={W - padX}
              y2={gy}
              stroke="var(--chart-grid)"
              strokeDasharray="4 4"
            />
          );
        })}

        <path
          d={`${pathD} L ${pts[pts.length - 1].x} ${H - padY} L ${pts[0].x} ${H - padY} Z`}
          fill="url(#qmArea)"
        />
        <path d={pathD} fill="none" stroke="#0ea5e9" strokeWidth="3" strokeLinecap="round" />

        {pts.map((p, i) => (
          <g key={i} style={{ cursor: 'pointer' }} onMouseEnter={() => setHoverIdx(i)}>
            <rect x={p.x - 22} y={0} width={44} height={H} fill="transparent" />
            <circle cx={p.x} cy={p.y} r={hoverIdx === i ? 6 : 3.5} fill="#0ea5e9" />
            <text
              x={p.x}
              y={H - 4}
              textAnchor="middle"
              fill={hoverIdx === i ? '#0ea5e9' : '#64748b'}
              fontSize="10.5"
              fontWeight="700"
              fontFamily="JetBrains Mono, Cairo"
            >
              {p.month}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

// Order of the dashboard pages (same as the sidebar) - used to decide if a page enters from the right or the left
const TAB_ORDER = ['overview', 'sales', 'finance', 'inventory', 'hr', 'risk', 'alerts', 'agents', 'reports', 'assistant', 'settings', 'flow'];

// ==================== MAIN APPLICATION ====================
export default function App() {
  const [authScreen, setAuthScreen] = useState('welcome');
  const [activeTab, setActiveTab] = useState('overview');
  // 3D page transition direction: going forward in the sidebar -> page flips in from the RIGHT, going back -> from the LEFT
  const tabDirRef = useRef({ tab: 'overview', dir: 'next' });
  if (tabDirRef.current.tab !== activeTab) {
    const from = TAB_ORDER.indexOf(tabDirRef.current.tab);
    const to = TAB_ORDER.indexOf(activeTab);
    tabDirRef.current = { tab: activeTab, dir: to >= from ? 'next' : 'prev' };
  }
  const tabDir = tabDirRef.current.dir;

  // 3D mouse-tilt: any card (KPI, panel, agent, health item...) leans toward the mouse, fast and eye-catching
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const SEL = '.kpi-box, .panel, .agent-card, .health-item-card, .pitch-stat-card, .auth-frosted-card, .auth-left-pitch';
    let cur = null;
    let rect = null;
    const reset = (el) => {
      if (!el) return;
      el.classList.remove('tilt-active');
      el.style.removeProperty('--rx');
      el.style.removeProperty('--ry');
      el.style.removeProperty('--sc');
    };
    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      let el = e.target && e.target.closest ? e.target.closest(SEL) : null;
      if (el && el.querySelector('canvas')) el = null; // never tilt the interactive 3D viewports
      if (el !== cur) {
        reset(cur);
        cur = el;
        rect = el ? el.getBoundingClientRect() : null; // measure BEFORE tilting so the maths stays stable
      }
      if (!cur || !rect) return;
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      // small cards lean a lot, big panels only a little
      const isAuth = cur.matches('.auth-frosted-card, .auth-left-pitch');
      let max = Math.max(3, Math.min(15, 15 - (rect.width - 240) / 55));
      if (isAuth) max = 5; // forms lean only a little
      cur.classList.add('tilt-active');
      cur.style.setProperty('--rx', `${(-y * 2 * max).toFixed(2)}deg`);
      cur.style.setProperty('--ry', `${(x * 2 * max).toFixed(2)}deg`);
      cur.style.setProperty('--sc', isAuth ? '1.015' : rect.width < 500 ? '1.045' : '1.012');
    };
    const onOut = (e) => {
      if (cur && (!e.relatedTarget || !cur.contains(e.relatedTarget))) {
        reset(cur);
        cur = null;
        rect = null;
      }
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseout', onOut);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseout', onOut);
      reset(cur);
    };
  }, []);

  // 3D mouse-tilt: every dashboard card leans towards the mouse pointer
  useEffect(() => {
    const SEL = '.kpi-box, .panel, .health-item-card, .risk-card, .agent-card, .pitch-stat-card';
    const noHover = window.matchMedia && window.matchMedia('(hover: none)').matches;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (noHover || reduce) return undefined;
    let cur = null;
    const release = (el) => {
      if (!el) return;
      el.classList.remove('tilting');
      el.style.removeProperty('--tilt-rx');
      el.style.removeProperty('--tilt-ry');
    };
    const onMove = (e) => {
      const t = e.target;
      let el = t && t.closest ? t.closest(SEL) : null;
      if (el && el.closest('.chat-box')) el = null; // do not wobble the chat while typing
      if (el !== cur) {
        release(cur);
        cur = el;
      }
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      // big cards tilt gently, small cards tilt more
      const max = Math.max(3, Math.min(12, 3200 / r.width));
      el.classList.add('tilt-ready', 'tilting');
      el.style.setProperty('--tilt-ry', `${(px * 2 * max).toFixed(2)}deg`);
      el.style.setProperty('--tilt-rx', `${(-py * 2 * max).toFixed(2)}deg`);
      el.style.setProperty('--tilt-sx', `${(-px * 26).toFixed(1)}px`);
      el.style.setProperty('--tilt-sy', `${(-py * 26 + 14).toFixed(1)}px`);
    };
    const onOut = (e) => {
      if (!e.relatedTarget) {
        release(cur);
        cur = null;
      }
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseout', onOut);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseout', onOut);
      release(cur);
    };
  }, []);
  const [overview3DMode, setOverview3DMode] = useState('globe');
  const [zoom3D, setZoom3D] = useState(1);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [theme, setTheme] = useState(() => localStorage.getItem('quadramind_theme') || 'dark');

  useEffect(() => {
    localStorage.setItem('quadramind_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);
  const [lang, setLang] = useState('en');
  const [fontScale, setFontScale] = useState(16);
  const [userRole, setUserRole] = useState('admin');
  const t = UI_TEXT[lang];

  // Custom Company Logo (persisted in localStorage so user can upload their own logo anytime)
  const [customLogoUrl, setCustomLogoUrl] = useState(() => {
    try {
      return localStorage.getItem('quadramind_custom_logo') || null;
    } catch {
      return null;
    }
  });
  const logoFileInputRef = useRef(null);

  // Saved User Accounts in localStorage (Zero hardcoded personal accounts)
  const [accounts, setAccounts] = useState(() => {
    try {
      const raw = localStorage.getItem('quadramind_v3_accounts');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [currentUser, setCurrentUser] = useState(null);

  // Auth Form Fields
  const [fullNameInput, setFullNameInput] = useState('');
  const [companyInput, setCompanyInput] = useState('');
  const [workspacePreset, setWorkspacePreset] = useState('elsewedy');
  const [emailInput, setEmailInput] = useState('');
  const [passInput, setPassInput] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [authErr, setAuthErr] = useState('');

  // Dynamic Workspace State
  const [workspace, setWorkspace] = useState(() => buildWorkspaceData('elsewedy', 'Elsewedy Electric'));
  const [customSkus, setCustomSkus] = useState([]);
  const [restockedIds, setRestockedIds] = useState([]);
  const [showAddSkuModal, setShowAddSkuModal] = useState(false);
  const [newSkuName, setNewSkuName] = useState('');
  const [newSkuCat, setNewSkuCat] = useState('Cables');
  const [newSkuRev, setNewSkuRev] = useState('48.5');

  // Interactive Decision, Risk & Audit Log State
  const [companyRiskScore, setCompanyRiskScore] = useState(38);
  const [approvedIds, setApprovedIds] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [toastMsg, setToastMsg] = useState('');
  const [alertFilter, setAlertFilter] = useState('All');
  const [aiBoost, setAiBoost] = useState(15);
  const [pricingOpt, setPricingOpt] = useState(10);

  // Settings Risk Thresholds
  const [highThreshold, setHighThreshold] = useState(80);
  const [watchThreshold, setWatchThreshold] = useState(50);
  const [notifEmail, setNotifEmail] = useState(true);
  const [notifCritical, setNotifCritical] = useState(true);
  const [notifWeekly, setNotifWeekly] = useState(true);

  // Reports State
  const [adminReports, setAdminReports] = useState(INITIAL_ADMIN_REPORTS);
  const [salesReports, setSalesReports] = useState(INITIAL_SALES_REPORTS);
  const [repDept, setRepDept] = useState('all');
  const [repPeriod, setRepPeriod] = useState('30d');
  const [repFormat, setRepFormat] = useState('PDF');

  // AI Assistant State
  const [chatHistory, setChatHistory] = useState([]);
  const [chatInput, setChatInput] = useState('');

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontScale}px`;
  }, [fontScale]);

  useEffect(() => {
    const compName = lang === 'ar' ? workspace.companyAr : workspace.companyEn;
    setChatHistory([
      {
        sender: 'ai',
        text:
          lang === 'ar'
            ? `مرحباً بك في مساعد ${compName} الذكي. اسألني عن المخاطر، المبيعات، التدفق النقدي، أو حالة المخزون والمنتجات.`
            : `Hi, I’m your QuadraMind ELSEWEDY AI assistant for ${compName}. Ask me about risks, sales, cash flow, or product inventory.`,
      },
    ]);
  }, [lang, workspace.companyEn, workspace.companyAr]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3800);
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      setCustomLogoUrl(dataUrl);
      try {
        localStorage.setItem('quadramind_custom_logo', dataUrl);
      } catch {}
      showToast(
        lang === 'ar'
          ? '✓ تم وضع الصورة بنجاح في خلفية لوحة التحكم (Dashboard Background)'
          : '✓ Image applied to Dashboard Background'
      );
    };
    reader.readAsDataURL(file);
  };

  const handleResetLogo = () => {
    setCustomLogoUrl(null);
    try {
      localStorage.removeItem('quadramind_custom_logo');
    } catch {}
    showToast(lang === 'ar' ? '✓ تم استعادة شعار QuadraMind الافتراضي' : '✓ Restored default QuadraMind emblem');
  };

  const addAuditEntry = (enText, arText) => {
    const now = new Date();
    const ts = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setAuditLogs((prev) => [{ id: Date.now(), ts, en: enText, ar: arText }, ...prev.slice(0, 6)]);
  };

  const launchAccountSession = (acc) => {
    const ws = buildWorkspaceData(acc.workspaceType, acc.companyName, (acc.email || acc.name || '').toLowerCase());
    setWorkspace(ws);
    setCompanyRiskScore(ws.baseRiskScore);
    setApprovedIds([]);
    setCustomSkus([]);
    setRestockedIds([]);
    setAuditLogs([]);
    setCurrentUser(acc);
    setAuthScreen('app');
    setActiveTab('overview');
  };

  const handleCreateAccount = (e) => {
    e.preventDefault();
    setAuthErr('');
    if (
      !fullNameInput.trim() ||
      !emailInput.trim() ||
      !passInput.trim()
    ) {
      setAuthErr(t.errFillAll);
      return;
    }

    const initials = fullNameInput
      .trim()
      .split(' ')
      .map((p) => p[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    const newAcc = {
      name: fullNameInput.trim(),
      initials: initials || 'QM',
      email: emailInput.trim().toLowerCase(),
      password: passInput,
      companyName: 'Elsewedy Electric',
      workspaceType: 'elsewedy',
    };

    const updated = [...accounts.filter((a) => a.email !== newAcc.email), newAcc];
    setAccounts(updated);
    try {
      localStorage.setItem('quadramind_v3_accounts', JSON.stringify(updated));
    } catch {}
    setCompanyInput('');
    launchAccountSession(newAcc);
  };

  const handleSignIn = (e) => {
    e.preventDefault();
    setAuthErr('');
    if (!emailInput.trim() || !passInput.trim()) {
      setAuthErr(t.errFillAll);
      return;
    }
    const found = accounts.find((a) => a.email === emailInput.trim().toLowerCase());
    if (!found) {
      setAuthErr(t.errInvalidLogin);
      return;
    }
    launchAccountSession(found);
  };

  const liveMarkets = workspace.marketsOverview.map((m) => {
    const action = RISK_ACTIONS_DATA.find((a) => a.id === m.id);
    if (action && approvedIds.includes(action.id)) {
      return {
        ...m,
        score: Math.max(24, m.score - action.riskDrop * 4),
        change: `-${action.riskDrop * 4}`,
      };
    }
    return m;
  });

  const getRiskStatus = (score) => {
    if (score >= highThreshold) return { label: t.statusHigh, cls: 'status-high' };
    if (score >= watchThreshold) return { label: t.statusWatch, cls: 'status-watch' };
    return { label: t.statusHealthy, cls: 'status-healthy' };
  };

  const translateStatus = (st) => {
    if (st === 'High risk') return t.statusHigh;
    if (st === 'Watch') return t.statusWatch;
    return t.statusHealthy;
  };

  const statusBadgeClass = (st) => {
    if (st === 'High risk') return 'status-high';
    if (st === 'Watch') return 'status-watch';
    return 'status-healthy';
  };

  const handleApproveAction = (action) => {
    if (approvedIds.includes(action.id)) return;
    setApprovedIds((prev) => [...prev, action.id]);
    setCompanyRiskScore((s) => Math.max(12, s - action.riskDrop));
    const mName = lang === 'ar' ? action.marketAr : action.marketEn;
    addAuditEntry(
      `Approved AI risk mitigation for ${action.marketEn} (-${action.riskDrop} pts)`,
      `تم اعتماد خطة معالجة المخاطر لسوق ${action.marketAr} (-${action.riskDrop} نقاط)`
    );
    showToast(
      lang === 'ar'
        ? `✓ تم اعتماد قرار الذكاء الاصطناعي لسوق ${mName} (انخفض مؤشر المخاطر بمقدار -${action.riskDrop})`
        : `✓ Approved AI action for ${mName} (Company risk score reduced by -${action.riskDrop})`
    );
  };

  const handleRestockSku = (sku) => {
    if (restockedIds.includes(sku.id)) return;
    setRestockedIds((prev) => [...prev, sku.id]);
    addAuditEntry(
      `Issued Emergency Restock PO for ${sku.nameEn} (${sku.id}) → Stock 88%`,
      `إصدار أمر توريد عاجل لمنتج ${sku.nameAr} (${sku.id}) → المخزون 88%`
    );
    showToast(
      lang === 'ar'
        ? `✓ تم إصدار أمر توريد عاجل لمنتج ${sku.nameAr} — ارتفع المخزون إلى 88%`
        : `✓ Emergency Restock PO issued for ${sku.nameEn} — Stock restored to 88%`
    );
  };

  const handleAddSku = (e) => {
    e.preventDefault();
    if (!newSkuName.trim()) return;
    const revNum = Math.max(5, parseFloat(newSkuRev) || 40);
    const created = {
      id: `ESW-${Math.floor(100 + Math.random() * 899)}`,
      nameEn: newSkuName.trim(),
      nameAr: newSkuName.trim(),
      catEn: newSkuCat,
      catAr:
        newSkuCat === 'Cables'
          ? t.catCables
          : newSkuCat === 'Transformers'
          ? t.catTransformers
          : t.catMeters,
      actual: revNum,
      forecast: +(revNum * 1.18).toFixed(1),
      stockPct: 95,
      status: 'Healthy',
    };
    setCustomSkus((prev) => [created, ...prev]);
    setNewSkuName('');
    setShowAddSkuModal(false);
    setOverview3DMode('towers');
    addAuditEntry(
      `Added new SKU ${created.nameEn} ($${created.actual}M) to 3D Revenue Towers`,
      `تمت إضافة المنتج ${created.nameAr} ($${created.actual}M) لأبراج الإيرادات 3D`
    );
    showToast(
      lang === 'ar'
        ? `✓ تمت إضافة المنتج ${created.nameAr} إلى لوحة التحكم وأبراج الـ 3D`
        : `✓ Added ${created.nameEn} to live matrix & 3D towers`
    );
  };

  const handleDownloadRealReport = (rep) => {
    const title = lang === 'ar' ? rep.nameAr : rep.nameEn;
    const comp = lang === 'ar' ? workspace.companyAr : workspace.companyEn;
    const csvContent = [
      `QuadraMind ELSEWEDY AI Executive Report - ${comp}`,
      `Report: ${title}`,
      `Company Risk Score: ${companyRiskScore}/100`,
      `Forecast Accuracy: ${workspace.forecastAccuracy}`,
      ``,
      `Market,Risk Score,Change`,
      ...liveMarkets.map((m) => `${m.en},${m.score},${m.change}`),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${rep.nameEn.replace(/\s+/g, '_')}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast(
      lang === 'ar'
        ? `⬇ تم تحميل ملف التقرير الحقيقي (${title})`
        : `⬇ Downloaded executive file: ${rep.nameEn}.csv`
    );
  };

  const handleGenerateReport = (e) => {
    e.preventDefault();
    const deptLabelEn =
      userRole === 'admin' ? (repDept === 'all' ? 'All Departments' : repDept) : 'Sales';
    const deptLabelAr =
      userRole === 'admin'
        ? repDept === 'all'
          ? 'جميع الأقسام'
          : repDept === 'Sales'
          ? t.navSales
          : repDept === 'Finance'
          ? t.navFinance
          : repDept === 'Inventory'
          ? t.navInventory
          : t.navHR
        : t.navSales;

    const newRep = {
      nameEn: `${workspace.companyEn} — ${deptLabelEn} Report`,
      nameAr: `${workspace.companyAr} — تقرير ${deptLabelAr}`,
      format: repFormat,
      genEn: 'Just now',
      genAr: 'الآن',
      status: 'Ready',
    };
    if (userRole === 'admin') {
      setAdminReports((prev) => [newRep, ...prev]);
    } else {
      setSalesReports((prev) => [newRep, ...prev]);
    }
    showToast(
      lang === 'ar'
        ? `✓ تم إنشاء التقرير بنجاح (${repFormat})`
        : `✓ Report generated successfully (${repFormat})`
    );
  };

  const handleSendChat = (promptText) => {
    const q = (promptText || chatInput).trim();
    if (!q) return;
    const lower = q.toLowerCase();
    const isAr = lang === 'ar' || /[\u0600-\u06FF]/.test(q);
    const compName = isAr ? workspace.companyAr : workspace.companyEn;

    const highRiskList = liveMarkets.filter((m) => m.score >= highThreshold);
    const lowStockSkus = allSkus.filter((s) => s.stockPct <= 30);
    const projectedLiftPct = (aiBoost * 0.62 + pricingOpt * 0.48).toFixed(1);
    const salesDept = workspace.departments.sales;
    const finDept = workspace.departments.finance;
    const invDept = workspace.departments.inventory;
    const hrDept = workspace.departments.hr;

    let reply = '';

    if (
      lower.includes('مرحبا') || lower.includes('اهلا') || lower.includes('أهلا') || lower.includes('ازيك') ||
      lower.includes('السلام') || lower.includes('hello') || lower.includes('hi') ||
      lower.includes('help') || lower.includes('مساعدة') || lower.includes('بتعمل ايه') || lower.includes('تقدر')
    ) {
      reply = isAr
        ? `أهلاً بك في مساعد QuadraMind ELSEWEDY AI التنفيذي لـ ${compName}! أنا متصل لحظياً بجميع الوكلاء الـ 11.\n\nيمكنك سؤالي عن أي تفصيلة مثل:\n• تحليل المخاطر والأسواق الحرجة (مؤشر الخطر الحالي: ${companyRiskScore}/100)\n• أداء الموارد البشرية والاستقالات (${hrDept.kpis[0].valAr} موظف · تسرب ${hrDept.kpis[1].valAr})\n• المبيعات والتوقعات (${salesDept.kpis[0].valAr} · زيادة محاكي AI +${projectedLiftPct}%)\n• السيولة والفواتير المتأخرة (${finDept.kpis[0].valAr} نقدية · ${finDept.kpis[1].valAr} متأخرات)\n• حالة المخزون والمنتجات.`
        : `Welcome to the QuadraMind ELSEWEDY AI Executive Copilot for ${compName}! I am connected live to all 11 autonomous agents.\n\nAsk me anything about:\n• Risk & Market Exposure (Current Risk Score: ${companyRiskScore}/100)\n• HR & Workforce Retention (${hrDept.kpis[0].valEn} headcount · ${hrDept.kpis[1].valEn} attrition)\n• Sales & AI Forecasts (${salesDept.kpis[0].valEn} revenue · +${projectedLiftPct}% simulator lift)\n• Cash Flow & Receivables (${finDept.kpis[0].valEn} cash · ${finDept.kpis[1].valEn} overdue)\n• Inventory & SKU stock levels.`;
    } else if (
      lower.includes('hr') || lower.includes('موارد') || lower.includes('بشرية') ||
      lower.includes('موظف') || lower.includes('تسرب') || lower.includes('استقال') ||
      lower.includes('attrition') || lower.includes('retention') || lower.includes('headcount') ||
      lower.includes('رواتب') || lower.includes('توظيف') || lower.includes('workforce')
    ) {
      reply = isAr
        ? `تقرير الموارد البشرية الحي (${compName}):\n• إجمالي القوى العاملة: ${hrDept.kpis[0].valAr} (${hrDept.kpis[0].deltaAr})\n• معدل التسرب الوظيفي: ${hrDept.kpis[1].valAr} (${hrDept.kpis[1].deltaAr})\n• رضا الموظفين: ${hrDept.kpis[2].valAr} | الوظائف الشاغرة: ${hrDept.kpis[3].valAr}\n• بؤر الخطر: غرب أفريقيا (14.2%) وشرق أفريقيا (12.9%) في المصانع ومراكز التوزيع.\n• التوصية الذكية: إطلاق مقابلات استبقاء عاجلة ومراجعة هيكل الرواتب والحوافز في السوقين.`
        : `Live HR & Workforce Intelligence (${compName}):\n• Total Headcount: ${hrDept.kpis[0].valEn} (${hrDept.kpis[0].deltaEn})\n• Attrition Rate: ${hrDept.kpis[1].valEn} (${hrDept.kpis[1].deltaEn})\n• Satisfaction: ${hrDept.kpis[2].valEn} | Open Roles: ${hrDept.kpis[3].valEn}\n• High-Risk Hotspots: West Africa (14.2%) and East Africa (12.9%) across factories & distribution centers.\n• AI Recommendation: Launch targeted retention interviews and salary-benchmark adjustments immediately.`;
    } else if (
      lower.includes('sales') || lower.includes('مبيعات') || lower.includes('ايراد') ||
      lower.includes('إيراد') || lower.includes('revenue') || lower.includes('orders') ||
      lower.includes('طلبات') || lower.includes('conversion') || lower.includes('تحويل') || lower.includes('توقعات')
    ) {
      reply = isAr
        ? `ملخص المبيعات والإيرادات (${compName}):\n• إجمالي الإيرادات: ${salesDept.kpis[0].valAr} (${salesDept.kpis[0].deltaAr})\n• الطلبات المنفذة: ${salesDept.kpis[1].valAr} | معدل التحويل: ${salesDept.kpis[2].valAr}\n• أقوى سوق: مصر ($812M بنمو +9%)، بينما تراجعت غرب أفريقيا (-18%) وشرق أفريقيا (-21%).\n• تأثير محاكي AI الحالي: تعزيز الطلب (${aiBoost}%) + التسعير (${pricingOpt}%) يحققان نمواً متوقعاً +${projectedLiftPct}%.`
        : `Live Sales & Revenue Analysis (${compName}):\n• Total Revenue: ${salesDept.kpis[0].valEn} (${salesDept.kpis[0].deltaEn})\n• Orders: ${salesDept.kpis[1].valEn} | Conversion: ${salesDept.kpis[2].valEn}\n• Top Market: Egypt ($812M, +9%), while West Africa (-18%) and East Africa (-21%) lag target.\n• Active What-If Simulator Impact: ${aiBoost}% demand boost + ${pricingOpt}% pricing optimization projects +${projectedLiftPct}% revenue lift.`;
    } else if (
      lower.includes('cash') || lower.includes('finance') || lower.includes('كاش') ||
      lower.includes('مالية') || lower.includes('نقد') || lower.includes('سيولة') ||
      lower.includes('فواتير') || lower.includes('مستحقات') || lower.includes('overdue') ||
      lower.includes('margin') || lower.includes('هامش') || lower.includes('ارباح') || lower.includes('أرباح')
    ) {
      reply = isAr
        ? `الوضع المالي والسيولة (${compName}):\n• الرصيد النقدي: ${finDept.kpis[0].valAr} (${finDept.kpis[0].deltaAr})\n• صافي هامش الربح: ${finDept.kpis[2].valAr} | الكفاية النقدية (Runway): ${finDept.kpis[3].valAr}\n• الفواتير المتأخرة: ارتفعت إلى ${finDept.kpis[1].valAr} ($84M في غرب أفريقيا و$61M في شرق أفريقيا).\n• التوصية الذكية: إرسال تذكيرات تحصيل فورية وتجميد الحد الائتماني لشركاء الجملة المتأخرين.`
        : `Financial & Cash Flow Briefing (${compName}):\n• Cash Balance: ${finDept.kpis[0].valEn} (${finDept.kpis[0].deltaEn})\n• Net Margin: ${finDept.kpis[2].valEn} | Runway: ${finDept.kpis[3].valEn}\n• Overdue Receivables: Surged to ${finDept.kpis[1].valEn} ($84M in West Africa, $61M in East Africa).\n• AI Recommendation: Trigger automated collection notices and freeze wholesale credit limits in high-risk zones.`;
    } else if (
      lower.includes('stock') || lower.includes('inventory') || lower.includes('مخزون') ||
      lower.includes('منتج') || lower.includes('sku') || lower.includes('elsewedy') ||
      lower.includes('السويدي') || lower.includes('cable') || lower.includes('transformer') || lower.includes('كابل') || lower.includes('محول') ||
      lower.includes('meter') || lower.includes('توريد') || lower.includes('بضاعة')
    ) {
      const criticalNames = lowStockSkus.length
        ? lowStockSkus.map((s) => `${isAr ? s.nameAr : s.nameEn} (${s.stockPct}%)`).join('، ')
        : isAr ? 'جميع الأصناف فوق مستوى الأمان حالياً' : 'All tracked SKUs are currently above safety stock';
      reply = isAr
        ? `حالة المخزون وسلاسل الإمداد (${compName}):\n• إجمالي الأصناف المراقبة: ${invDept.kpis[0].valAr} | معدل الدوران: ${invDept.kpis[2].valAr}\n• الأصناف الحرجة (تحتاج توريد عاجل): ${criticalNames}.\n• التوصية الذكية: إصدار أمر شراء مبكر (Restock PO) لتجنب نفاد المخزون خلال 12 يوماً.`
        : `Inventory & Supply Chain Status (${compName}):\n• Tracked SKUs: ${invDept.kpis[0].valEn} | Turnover: ${invDept.kpis[2].valEn}\n• Critical Low-Stock Items: ${criticalNames}.\n• AI Recommendation: Issue immediate Restock POs and reserve backup factory capacity to prevent stock-outs within 12 days.`;
    } else if (
      lower.includes('risk') || lower.includes('market') || lower.includes('مخاطر') ||
      lower.includes('خطر') || lower.includes('أسواق') || lower.includes('اسواق') ||
      lower.includes('قرار') || lower.includes('توصية') || lower.includes('alert') || lower.includes('تنبيه')
    ) {
      const topMarkets = highRiskList.length
        ? highRiskList.map((m) => `${isAr ? m.ar : m.en} (${m.score})`).join('، ')
        : isAr ? 'لا توجد أسواق تتجاوز حد الخطر العالي حالياً' : 'No markets currently exceed the high-risk threshold';
      reply = isAr
        ? `تقييم المخاطر التنفيذي (${compName}):\n• مؤشر مخاطر الشركة العام: ${companyRiskScore}/100 (تم اعتماد ${approvedIds.length} قرارات من أصل ${RISK_ACTIONS_DATA.length}).\n• الأسواق عالية المخاطر: ${topMarkets}.\n• التنبيهات النشطة: ${workspace.activeAlertsCount} تنبيهات.\n• أهم قرار مقترح الآن: اعتماد خطة حوافز الموزعين في غرب أفريقيا وتجميد الائتمان المتأخر في شرق أفريقيا.`
        : `Executive Risk Assessment (${compName}):\n• Overall Company Risk Score: ${companyRiskScore}/100 (${approvedIds.length}/${RISK_ACTIONS_DATA.length} actions approved).\n• High-Risk Markets: ${topMarkets}.\n• Active Alerts: ${workspace.activeAlertsCount}.\n• Priority Decision: Approve the West Africa distributor incentive plan and enforce credit-limit controls in East Africa.`;
    } else {
      reply = isAr
        ? `تحليل QuadraMind ELSEWEDY AI لسؤالك ("${q}") حول ${compName}:\n• مؤشر المخاطر العام: ${companyRiskScore}/100 (${highRiskList.length} أسواق عالية المخاطر).\n• المبيعات والسيولة: إيرادات ${salesDept.kpis[0].valAr}، رصيد نقدي ${finDept.kpis[0].valAr}، ومستحقات متأخرة ${finDept.kpis[1].valAr}.\n• المخزون والموارد البشرية: ${lowStockSkus.length} أصناف منخفضة المخزون، ومعدل تسرب وظيفي ${hrDept.kpis[1].valAr}.\n• الخلاصة التنفيذية: الوكلاء الـ 11 يوصون بالتركيز أولاً على خفض مخاطر غرب أفريقيا وشرق أفريقيا مع تفعيل محاكي التسعير الذكي (+${projectedLiftPct}% نمو متوقع).`
        : `QuadraMind ELSEWEDY AI Executive Synthesis for "${q}" (${compName}):\n• Enterprise Risk Score: ${companyRiskScore}/100 (${highRiskList.length} high-risk markets).\n• Revenue & Liquidity: ${salesDept.kpis[0].valEn} revenue, ${finDept.kpis[0].valEn} cash on hand, and ${finDept.kpis[1].valEn} overdue receivables.\n• Operations & People: ${lowStockSkus.length} SKUs near stock-out, and ${hrDept.kpis[1].valEn} workforce attrition.\n• Executive Takeaway: All 11 agents prioritize stabilizing West Africa & East Africa while leveraging AI pricing optimization (+${projectedLiftPct}% projected lift).`;
    }

    setChatHistory((prev) => [...prev, { sender: 'user', text: q }, { sender: 'ai', text: reply }]);
    setChatInput('');
  };

  const allSkus = [...customSkus, ...workspace.skus].map((s) =>
    restockedIds.includes(s.id) ? { ...s, stockPct: 88, status: 'Healthy' } : s
  );

  // High-contrast, vivid icon badges for every single navigation item
  const navItems = [
    { id: 'overview', label: t.navOverview, sub: t.navOverviewSub, icon: LayoutDashboard, color: '#0ea5e9', bg: 'rgba(14, 165, 233, 0.22)', border: 'rgba(14, 165, 233, 0.55)' },
    { id: 'sales', label: t.navSales, sub: t.navSalesSub, icon: TrendingUp, color: '#10b981', bg: 'rgba(16, 185, 129, 0.22)', border: 'rgba(16, 185, 129, 0.55)' },
    { id: 'finance', label: t.navFinance, sub: t.navFinanceSub, icon: Wallet, color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.22)', border: 'rgba(245, 158, 11, 0.55)' },
    { id: 'inventory', label: t.navInventory, sub: t.navInventorySub, icon: Package, color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.22)', border: 'rgba(59, 130, 246, 0.55)' },
    { id: 'hr', label: t.navHR, sub: t.navHRSub, icon: Users, color: '#a855f7', bg: 'rgba(168, 85, 247, 0.22)', border: 'rgba(168, 85, 247, 0.55)' },
    { id: 'risk', label: t.navRisk, sub: t.navRiskSub, icon: ShieldAlert, color: '#ef4444', bg: 'rgba(239, 68, 68, 0.22)', border: 'rgba(239, 68, 68, 0.55)', badge: RISK_ACTIONS_DATA.length - approvedIds.length },
    { id: 'alerts', label: t.navAlerts, sub: t.navAlertsSub, icon: Bell, color: '#f97316', bg: 'rgba(249, 115, 22, 0.22)', border: 'rgba(249, 115, 22, 0.55)', badge: workspace.activeAlertsCount },
    { id: 'agents', label: t.navAgents, sub: t.navAgentsSub, icon: Bot, color: '#6366f1', bg: 'rgba(99, 102, 241, 0.22)', border: 'rgba(99, 102, 241, 0.55)' },
    { id: 'reports', label: t.navReports, sub: t.navReportsSub, icon: FileText, color: '#14b8a6', bg: 'rgba(20, 184, 166, 0.22)', border: 'rgba(20, 184, 166, 0.55)' },
    { id: 'assistant', label: t.navAssistant, sub: t.navAssistantSub, icon: MessageSquare, color: '#06b6d4', bg: 'rgba(6, 182, 212, 0.22)', border: 'rgba(6, 182, 212, 0.55)' },
    { id: 'settings', label: t.navSettings, sub: t.navSettingsSub, icon: Settings, color: '#94a3b8', bg: 'rgba(148, 163, 184, 0.22)', border: 'rgba(148, 163, 184, 0.55)' },
    { id: 'flow', label: t.navFlow, sub: t.navFlowSub, icon: GitBranch, color: '#ec4899', bg: 'rgba(236, 72, 153, 0.22)', border: 'rgba(236, 72, 153, 0.55)' },
  ];

  // Hidden file input for custom company logo upload
  const hiddenLogoInput = (
    <input
      ref={logoFileInputRef}
      type="file"
      accept="image/*"
      style={{ display: 'none' }}
      onChange={handleLogoUpload}
    />
  );

  // ==================== 3D SPATIAL GLASS AUTH (WELCOME / CREATE ACCOUNT / SIGN IN) ====================
  if (authScreen !== 'app') {
    return (
      <div className="qm-root" data-theme={theme} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        {hiddenLogoInput}
        <div className={`auth-3d-stage${authScreen !== 'welcome' ? ' auth-fit' : ''}`}>
          <GuardianCore3D
            sideLayout={authScreen === 'signin' || authScreen === 'signup'}
            elevatedHero={authScreen === 'welcome'}
            customLogoUrl={customLogoUrl}
          />

          {/* Top Bar */}
          <header className="auth-topbar">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <QuadraMindLogo size={42} customSrc={customLogoUrl} />
              <div>
                <strong style={{ fontSize: '1.12rem', letterSpacing: '0.6px', display: 'block' }}>
                  {t.brandName}
                </strong>
                <span style={{ fontSize: '0.73rem', color: 'var(--cyan-accent)', fontWeight: 700 }}>
                  {t.brandTagline}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <div className="system-online-pill">
                <span className="live-dot" />
                {t.systemOnline}
              </div>

              <button
                type="button"
                className="auth-glass-btn"
                onClick={() => setTheme((th) => (th === 'light' ? 'dark' : 'light'))}
              >
                {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
                {theme === 'light' ? t.darkLbl : t.lightLbl}
              </button>

              <button
                type="button"
                className="auth-glass-btn"
                onClick={() => setLang((l) => (l === 'en' ? 'ar' : 'en'))}
              >
                <Globe size={16} />
                {lang === 'en' ? 'العربية' : 'English'}
              </button>
            </div>
          </header>

          {/* SCREEN 1: COMPACT REFINED WELCOME */}
          {authScreen === 'welcome' && (
            <div className="welcome-center animate-in">
              <div className="welcome-eyebrow">{t.welcomeEyebrow}</div>
              <h1 className="welcome-title">{t.brandName}</h1>
              <p className="welcome-sub">{t.welcomeSub}</p>

              <div className="welcome-cta-row">
                <button
                  type="button"
                  className="btn-cyan-primary"
                  onClick={() => {
                    setAuthErr('');
                    setAuthScreen('signup');
                  }}
                >
                  <UserPlus size={17} /> {t.createAccount}
                </button>
                <button
                  type="button"
                  className="auth-glass-btn"
                  style={{ padding: '12px 20px', fontSize: '0.92rem' }}
                  onClick={() => {
                    setAuthErr('');
                    setAuthScreen('signin');
                  }}
                >
                  {t.signInToDash} <ArrowRight size={17} />
                </button>
              </div>

              <div className="welcome-pills">
                <div className="feature-chip">
                  <Bot size={16} color="#38bdf8" /> {t.pillAgents}
                </div>
                <div className="feature-chip">
                  <Sparkles size={16} color="#38bdf8" /> {t.pillMonitor}
                </div>
                <div className="feature-chip">
                  <Bell size={16} color="#fb923c" /> {t.pillAlerts}
                </div>
              </div>
            </div>
          )}

          {/* SCREEN 2 & 3: SPATIAL GLASS CREATE ACCOUNT / SIGN IN */}
          {(authScreen === 'signup' || authScreen === 'signin') && (
            <div key={authScreen} className="auth-glass-grid auth-3d-in">
              {/* LEFT = moving 3D logo (canvas behind), MIDDLE = explanation text beside the logo, RIGHT = sign in / create form */}
              <div className="auth-logo-slot" aria-hidden="true" />
              <div className="auth-right-col" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
              <div className="auth-left-pitch">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span className="system-online-pill" style={{ margin: 0 }}>
                    <span className="live-dot" /> {t.spatial3DBadge}
                  </span>
                </div>

                <h2>
                  {authScreen === 'signup' ? t.authPitchTitleSignUp : t.authPitchTitleSignIn}
                </h2>
                <p>{t.authPitchSub}</p>
                <ul className="pitch-points">
                  {(authScreen === 'signup'
                    ? [t.signUpP1, t.signUpP2, t.signUpP3]
                    : [t.signInP1, t.signInP2, t.signInP3]
                  ).map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>

                <div className="pitch-stats">
                  <div className="pitch-stat-card">
                    <strong>11 AI</strong>
                    <span>{t.pillAgents}</span>
                  </div>
                  <div className="pitch-stat-card">
                    <strong>94.3%</strong>
                    <span>{t.kpiForecastAcc}</span>
                  </div>
                  <div className="pitch-stat-card">
                    <strong>WebGL</strong>
                    <span>{t.liveWebglBadge}</span>
                  </div>
                </div>

                <div style={{ marginTop: '14px' }}>
                  <button
                    type="button"
                    className="auth-glass-btn"
                    onClick={() => setAuthScreen('welcome')}
                  >
                    {t.backWelcome}
                  </button>
                </div>
              </div>

              <div className="auth-frosted-card">
                <h1>{authScreen === 'signup' ? t.createAccount : t.signIn}</h1>
                <p className="sub">
                  {authScreen === 'signup' ? t.authSubSignUp : t.authSubSignIn}
                </p>

                {authErr && <div className="auth-error">{authErr}</div>}

                {authScreen === 'signup' ? (
                  <form onSubmit={handleCreateAccount}>
                    <div className="auth-field">
                      <label>{t.fullName}</label>
                      <input
                        type="text"
                        className="dark-glass-input no-icon"
                        placeholder={t.fullNamePh}
                        value={fullNameInput}
                        onChange={(e) => setFullNameInput(e.target.value)}
                      />
                    </div>

                    <div className="auth-field">
                      <label>{t.workEmail}</label>
                      <div className="auth-input-wrap">
                        <Mail size={16} className="lead-icon" />
                        <input
                          type="email"
                          className="dark-glass-input"
                          placeholder="name@company.com"
                          value={emailInput}
                          onChange={(e) => setEmailInput(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="auth-field">
                      <label>{t.password}</label>
                      <div className="auth-input-wrap">
                        <Lock size={16} className="lead-icon" />
                        <input
                          type={showPass ? 'text' : 'password'}
                          className="dark-glass-input"
                          placeholder="••••••••••••"
                          value={passInput}
                          onChange={(e) => setPassInput(e.target.value)}
                        />
                        <button
                          type="button"
                          className="eye-btn"
                          onClick={() => setShowPass((s) => !s)}
                        >
                          {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                    </div>

                    <button type="submit" className="btn-cyan-primary" style={{ width: '100%', marginTop: '6px' }}>
                      {t.createAccount} <ArrowRight size={17} />
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleSignIn}>
                    <div className="auth-field">
                      <label>{t.workEmail}</label>
                      <div className="auth-input-wrap">
                        <Mail size={16} className="lead-icon" />
                        <input
                          type="email"
                          className="dark-glass-input"
                          placeholder="name@company.com"
                          value={emailInput}
                          onChange={(e) => setEmailInput(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="auth-field">
                      <label>{t.password}</label>
                      <div className="auth-input-wrap">
                        <Lock size={16} className="lead-icon" />
                        <input
                          type={showPass ? 'text' : 'password'}
                          className="dark-glass-input"
                          placeholder="••••••••••••"
                          value={passInput}
                          onChange={(e) => setPassInput(e.target.value)}
                        />
                        <button
                          type="button"
                          className="eye-btn"
                          onClick={() => setShowPass((s) => !s)}
                        >
                          {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                    </div>

                    <button type="submit" className="btn-cyan-primary" style={{ width: '100%', marginTop: '6px' }}>
                      {t.signIn} <ArrowRight size={17} />
                    </button>

                    {accounts.length > 0 && (
                      <div style={{ marginTop: '16px', paddingTop: '14px', borderTop: '1px solid rgba(56,189,248,0.2)' }}>
                        <div style={{ fontSize: '0.78rem', color: '#94a3b8', marginBottom: '8px', fontWeight: 700 }}>
                          {t.savedAccountsQuick}
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          {accounts.map((acc) => (
                            <button
                              key={acc.email}
                              type="button"
                              className="auth-glass-btn"
                              style={{ justifyContent: 'space-between', width: '100%' }}
                              onClick={() => launchAccountSession(acc)}
                            >
                              <span>
                                {acc.name} ({lang === 'ar' ? 'شركة السويدي إليكتريك' : 'Elsewedy Electric'})
                              </span>
                              <ArrowRight size={14} />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </form>
                )}

                <div style={{ marginTop: '16px', textAlign: 'center', fontSize: '0.86rem', color: '#94a3b8' }}>
                  {authScreen === 'signup' ? (
                    <>
                      {t.haveAccount}{' '}
                      <button
                        type="button"
                        style={{ background: 'none', border: 'none', color: '#38bdf8', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}
                        onClick={() => {
                          setAuthScreen('signin');
                          setAuthErr('');
                        }}
                      >
                        {t.signIn}
                      </button>
                    </>
                  ) : (
                    <>
                      {t.noAccount}{' '}
                      <button
                        type="button"
                        style={{ background: 'none', border: 'none', color: '#38bdf8', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}
                        onClick={() => {
                          setAuthScreen('signup');
                          setAuthErr('');
                        }}
                      >
                        {t.createAccount}
                      </button>
                    </>
                  )}
                </div>
              </div>
              </div>
            </div>
          )}

          <div style={{ position: 'relative', zIndex: 3, textAlign: 'center', fontSize: '0.78rem', color: '#94a3b8' }}>
            {t.brandName} • {t.brandTagline}
          </div>
        </div>
      </div>
    );
  }

  // ==================== MAIN WORKSPACE (SCREENS 3–15 WITH VIVID ICONS & COMPANY LOGO BACKDROP) ====================
  const currentDept = workspace.departments[activeTab];
  const compDisplayName = lang === 'ar' ? workspace.companyAr : workspace.companyEn;

  const deptIconsMap = {
    sales: { icon: TrendingUp, bg: 'rgba(16, 185, 129, 0.2)', col: '#10b981' },
    finance: { icon: Wallet, bg: 'rgba(245, 158, 11, 0.2)', col: '#f59e0b' },
    inventory: { icon: Package, bg: 'rgba(14, 165, 233, 0.2)', col: '#0ea5e9' },
    hr: { icon: Users, bg: 'rgba(168, 85, 247, 0.2)', col: '#a855f7' },
  };

  const activeNavMeta = navItems.find((n) => n.id === activeTab) || navItems[0];
  const ActiveTabIcon = activeNavMeta.icon;

  return (
    <div className="qm-root" data-theme={theme} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {hiddenLogoInput}

      {/* DASHBOARD BACKGROUND WITH CUSTOM UPLOADED IMAGE & EXECUTIVE WATERMARK */}
      <div className="dashboard-logo-backdrop" aria-hidden="true">
        <div className="static-dashboard-grid" />
        {customLogoUrl && (
          <img
            src={customLogoUrl}
            alt="Dashboard Background"
            className="dashboard-bg-custom-img"
          />
        )}
        <div className="backdrop-logo-label-wrap">
          <div className="backdrop-logo-label">
            {workspace.isElsewedy ? 'QuadraMind ELSEWEDY AI' : workspace.companyEn}
          </div>
        </div>
      </div>

      <div className="shell-grid">
        {/* Sidebar with High-Contrast Vivid Icon Badges */}
        <aside className={`qm-sidebar ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          <div>
            <div className="sidebar-brand">
              <div className="sidebar-brand-left">
                <QuadraMindLogo size={38} customSrc={customLogoUrl} />
                <span>{t.brandName}</span>
              </div>
              <button
                type="button"
                className="tool-chip-btn mobile-nav-btn"
                style={{ padding: '5px 8px' }}
                onClick={() => setMobileMenuOpen(false)}
              >
                <X size={16} />
              </button>
            </div>

            <nav className="nav-stack">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`side-link ${isActive ? 'active' : ''}`}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                  >
                    <span className="side-link-left">
                      <span
                        className="nav-icon-badge"
                        style={{
                          background: isActive ? item.color : item.bg,
                          border: `1.5px solid ${item.border}`,
                          color: isActive ? '#ffffff' : item.color,
                          boxShadow: isActive ? `0 4px 14px ${item.border}` : 'none',
                        }}
                      >
                        <Icon size={18} strokeWidth={2.3} />
                      </span>
                      <span className="nav-item-text">
                        <span>{item.label}</span>
                        <span className="nav-item-sub">{item.sub}</span>
                      </span>
                    </span>
                    {item.badge > 0 && <span className="nav-badge">{item.badge}</span>}
                  </button>
                );
              })}
            </nav>
          </div>

          <div style={{ paddingTop: '12px', borderTop: '1px solid var(--border-color)' }}>
            <button
              type="button"
              className="side-link"
              style={{ width: '100%' }}
              onClick={() => {
                setCurrentUser(null);
                setAuthScreen('signin');
                setMobileMenuOpen(false);
              }}
            >
              <span className="side-link-left">
                <span
                  className="nav-icon-badge"
                  style={{
                    background: 'rgba(239, 68, 68, 0.2)',
                    border: '1.5px solid rgba(239, 68, 68, 0.55)',
                    color: '#ef4444',
                  }}
                >
                  <LogOut size={17} strokeWidth={2.3} />
                </span>
                <span style={{ color: 'var(--risk-high)' }}>{t.signOut}</span>
              </span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main style={{ minWidth: 0 }}>
          <header className="topbar">
            <div className="topbar-left">
              <button
                type="button"
                className="tool-chip-btn mobile-nav-btn"
                onClick={() => setMobileMenuOpen((o) => !o)}
              >
                <Menu size={18} />
              </button>

              <h1>
                <span
                  className="icon-pill"
                  style={{
                    width: 36,
                    height: 36,
                    background: activeNavMeta.bg,
                    border: `1.5px solid ${activeNavMeta.border}`,
                    color: activeNavMeta.color,
                  }}
                >
                  <ActiveTabIcon size={19} strokeWidth={2.3} />
                </span>
                {activeTab === 'overview' && `${compDisplayName} — ${t.navOverview}`}
                {currentDept && (lang === 'ar' ? currentDept.titleAr : currentDept.titleEn)}
                {activeTab === 'risk' && t.navRisk}
                {activeTab === 'alerts' && t.navAlerts}
                {activeTab === 'agents' && t.navAgents}
                {activeTab === 'reports' && t.navReports}
                {activeTab === 'assistant' && t.navAssistant}
                {activeTab === 'settings' && t.navSettings}
                {activeTab === 'flow' && t.navFlow}
              </h1>

              <span className="live-status-pill">
                <span className="live-dot" />
                {t.liveAgentsOnline}
              </span>
            </div>

            <div className="topbar-right">
              {/* Upload Custom Logo -> Appears in Dashboard Background */}
              <button
                type="button"
                className="tool-chip-btn"
                onClick={() => logoFileInputRef.current?.click()}
              >
                <Upload size={14} />
                {t.uploadLogoBtn}
              </button>

              {/* Elsewedy Electric Enterprise Badge */}
              <div
                className="tool-chip-btn"
                style={{ cursor: 'default' }}
              >
                <Building2 size={15} color="var(--cyan-accent)" />
                <span>{compDisplayName}</span>
              </div>

              <button
                type="button"
                className="tool-chip-btn"
                onClick={() => setTheme((th) => (th === 'light' ? 'dark' : 'light'))}
              >
                {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
                {theme === 'light' ? t.darkLbl : t.lightLbl}
              </button>

              <button
                type="button"
                className="tool-chip-btn"
                onClick={() => setLang((l) => (l === 'en' ? 'ar' : 'en'))}
              >
                <Globe size={15} />
                {lang === 'en' ? 'العربية' : 'English'}
              </button>

              {/* Settings Button right next to Language */}
              <button
                type="button"
                className={`tool-chip-btn ${activeTab === 'settings' ? 'active-chip' : ''}`}
                onClick={() => setActiveTab('settings')}
              >
                <Settings size={15} />
                {t.navSettings}
              </button>

              {/* Exit to Home Page Button */}
              <button
                type="button"
                className="tool-chip-btn exit-home-btn"
                onClick={() => {
                  setAuthScreen('welcome');
                  setMobileMenuOpen(false);
                }}
              >
                <Home size={15} />
                {t.exitHomeBtn}
              </button>

              {currentUser && (
                <button
                  type="button"
                  className="tool-chip-btn"
                  onClick={() => setActiveTab('settings')}
                >
                  <strong>{currentUser.initials}</strong> · {currentUser.name}
                </button>
              )}
            </div>
          </header>

          {toastMsg && (
            <div
              style={{
                margin: '16px 24px 0',
                padding: '12px 18px',
                borderRadius: '14px',
                background: 'var(--risk-healthy-bg)',
                border: '1px solid var(--risk-healthy)',
                color: 'var(--risk-healthy)',
                fontWeight: 700,
                fontSize: '0.89rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <CheckCircle2 size={18} />
              {toastMsg}
            </div>
          )}

          <div key={activeTab} className={`page-body page-3d page-3d-${tabDir}`}>
            {/* ==================== OVERVIEW DASHBOARD ==================== */}
            {activeTab === 'overview' && (
              <>
                <div className="kpi-grid-4">
                  <div className="kpi-box">
                    <div className="kpi-top-row">
                      <span className="kpi-label">{t.kpiRiskScore}</span>
                      <div className="icon-pill" style={{ background: 'var(--risk-watch-bg)', color: 'var(--risk-watch)' }}>
                        <ShieldAlert size={20} />
                      </div>
                    </div>
                    <div className="kpi-val">{companyRiskScore} / 100</div>
                    <div className="kpi-delta delta-warn">
                      {approvedIds.length > 0 ? t.afterAiActions : t.thisWeek}
                    </div>
                  </div>

                  <div className="kpi-box">
                    <div className="kpi-top-row">
                      <span className="kpi-label">{t.kpiActiveAlerts}</span>
                      <div className="icon-pill" style={{ background: 'var(--risk-high-bg)', color: 'var(--risk-high)' }}>
                        <Bell size={20} />
                      </div>
                    </div>
                    <div className="kpi-val">{workspace.activeAlertsCount}</div>
                    <div className="kpi-delta delta-bad">
                      {workspace.criticalAlertsCount} {lang === 'ar' ? 'تنبيهات حرجة' : 'critical alerts'}
                    </div>
                  </div>

                  <div className="kpi-box">
                    <div className="kpi-top-row">
                      <span className="kpi-label">{t.kpiMarketsMonitored}</span>
                      <div className="icon-pill" style={{ background: 'var(--blue-soft)', color: 'var(--cyan-accent)' }}>
                        <Globe size={20} />
                      </div>
                    </div>
                    <div className="kpi-val">{liveMarkets.length}</div>
                    <div className="kpi-delta delta-warn">
                      {liveMarkets.filter((m) => m.score >= highThreshold).length}{' '}
                      {t.highRiskCount}
                    </div>
                  </div>

                  <div className="kpi-box">
                    <div className="kpi-top-row">
                      <span className="kpi-label">{t.kpiForecastAcc}</span>
                      <div className="icon-pill" style={{ background: 'var(--risk-healthy-bg)', color: 'var(--risk-healthy)' }}>
                        <Target size={20} />
                      </div>
                    </div>
                    <div className="kpi-val">{workspace.forecastAccuracy}</div>
                    <div className="kpi-delta delta-up-good">▲ +1.2%</div>
                  </div>
                </div>

                {/* Chief AI Agent Banner */}
                <div className="ai-banner">
                  <div>
                    <div className="ai-banner-tag">
                      <Sparkles size={16} /> {t.aiChiefTag}
                    </div>
                    <p>{lang === 'ar' ? workspace.chiefInsight.ar : workspace.chiefInsight.en}</p>
                  </div>
                  <button
                    type="button"
                    className="btn-cyan-primary"
                    onClick={() => setActiveTab('risk')}
                  >
                    <ShieldCheck size={17} /> {t.reviewActions}
                  </button>
                </div>

                {/* COMPLETE 3D SPATIAL ARCHITECTURE + DEPARTMENT HEALTH & LIVE SIMULATOR */}
                <div className="two-col-grid">
                  <div className="panel">
                    <div className="panel-head">
                      <div>
                        <h3>
                          <Layers size={19} color="var(--cyan-accent)" /> {t.spatial3DTitle}
                        </h3>
                        <p>{t.spatial3DSub}</p>
                      </div>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {[
                          { id: 'globe', label: t.modeGlobe, icon: Globe },
                          { id: 'towers', label: t.modeTowers, icon: BarChart3 },
                          { id: 'pillars', label: t.modePillars, icon: Layers },
                          { id: 'hr', label: t.modeHR, icon: Users },
                        ].map((m) => {
                          const MIcon = m.icon;
                          const isSelected = overview3DMode === m.id;
                          return (
                            <button
                              key={m.id}
                              type="button"
                              className="tool-chip-btn"
                              style={
                                isSelected
                                  ? {
                                      background: 'rgba(14, 165, 233, 0.18)',
                                      borderColor: 'var(--cyan-accent)',
                                      color: 'var(--cyan-accent)',
                                    }
                                  : {}
                              }
                              onClick={() => setOverview3DMode(m.id)}
                            >
                              <MIcon size={14} /> {m.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="viewport-3d">
                      <ExecutiveSpatial3D
                        mode={overview3DMode}
                        markets={liveMarkets}
                        skus={allSkus}
                        aiBoost={aiBoost}
                        deptHealth={workspace.deptHealth}
                        departments={workspace.departments}
                        highThreshold={highThreshold}
                        watchThreshold={watchThreshold}
                        zoomFactor={zoom3D}
                        lang={lang}
                        onSelectDept={(deptId) => {
                          const target = workspace.deptHealth.find((d) => d.id === deptId);
                          setActiveTab(deptId);
                          if (target) {
                            showToast(
                              lang === 'ar'
                                ? `تم الانتقال إلى لوحة تحكم ${target.ar} (${target.pct}%)`
                                : `Opened ${target.en} Live Dashboard (${target.pct}%)`
                            );
                          }
                        }}
                      />

                      <div className="hud-pill-overlay">
                        <span className="hud-chip">
                          {t.highRiskAbove} {highThreshold} • {t.watchAbove} {watchThreshold}
                        </span>
                        <span className="hud-chip" style={{ color: 'var(--cyan-accent)' }}>
                          {compDisplayName} • {t.webglHudTag}
                        </span>
                      </div>

                      <div className="hud-bottom-overlay">
                        {/* Dynamic Legend matching active 3D Mode */}
                        <div className="hud-chip" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          {overview3DMode === 'towers' ? (
                            <>
                              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                                <i style={{ width: 9, height: 9, borderRadius: 2, background: '#2563eb', display: 'inline-block' }} />
                                {t.legendActual}
                              </span>
                              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                                <i style={{ width: 9, height: 9, borderRadius: 2, background: '#38bdf8', display: 'inline-block' }} />
                                {t.legendAiForecast}
                              </span>
                            </>
                          ) : overview3DMode === 'hr' ? (
                            <>
                              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                                <i style={{ width: 9, height: 9, borderRadius: '50%', background: '#a855f7', display: 'inline-block' }} />
                                {lang === 'ar' ? 'نسبة الاستبقاء (91.3%)' : 'Retention (91.3%)'}
                              </span>
                              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                                <i style={{ width: 9, height: 9, borderRadius: 2, background: '#ef4444', display: 'inline-block' }} />
                                {lang === 'ar' ? 'التسرب الوظيفي (W. Africa 14.2% · E. Africa 12.9%)' : 'Attrition (W. Africa 14.2% · E. Africa 12.9%)'}
                              </span>
                            </>
                          ) : (
                            <>
                              {workspace.deptHealth.map((d) => (
                                <button
                                  key={d.id}
                                  type="button"
                                  onClick={() => {
                                    setActiveTab(d.id);
                                    showToast(
                                      lang === 'ar'
                                        ? `تم فتح لوحة تحكم ${d.ar}`
                                        : `Opened ${d.en} Dashboard`
                                    );
                                  }}
                                  style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '5px',
                                    background: 'transparent',
                                    border: 'none',
                                    color: 'inherit',
                                    fontFamily: 'inherit',
                                    fontSize: 'inherit',
                                    fontWeight: 700,
                                    cursor: 'pointer',
                                    padding: 0,
                                  }}
                                >
                                  <i style={{ width: 9, height: 9, borderRadius: '50%', background: d.color, display: 'inline-block' }} />
                                  {lang === 'ar' ? d.ar : d.en} ({d.pct}%)
                                </button>
                              ))}
                            </>
                          )}
                        </div>

                        {/* Interactive 3D Zoom & Reset Controls */}
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <button
                            type="button"
                            className="tool-chip-btn"
                            style={{ padding: '5px 9px' }}
                            onClick={() => setZoom3D((z) => Math.min(1.45, +(z + 0.15).toFixed(2)))}
                          >
                            <ZoomIn size={14} />
                          </button>
                          <button
                            type="button"
                            className="tool-chip-btn"
                            style={{ padding: '5px 9px' }}
                            onClick={() => setZoom3D((z) => Math.max(0.75, +(z - 0.15).toFixed(2)))}
                          >
                            <ZoomOut size={14} />
                          </button>
                          <button
                            type="button"
                            className="tool-chip-btn"
                            style={{ padding: '5px 9px' }}
                            onClick={() => setZoom3D(1)}
                          >
                            <RotateCcw size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Department Health + Live AI What-If Controls */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                    <div className="panel">
                      <div className="panel-head">
                        <div>
                          <h3>
                            <Activity size={19} color="var(--cyan-accent)" /> {t.deptHealthTitle}
                          </h3>
                          <p>{t.deptHealthSub}</p>
                        </div>
                      </div>

                      <div className="health-list">
                        {workspace.deptHealth.map((d) => {
                          const meta = deptIconsMap[d.id];
                          const DIcon = meta.icon;
                          return (
                            <div
                              key={d.id}
                              className="health-item-card"
                              onClick={() => setActiveTab(d.id)}
                            >
                              <div className="health-row-top">
                                <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                  <span
                                    className="icon-pill"
                                    style={{ width: 32, height: 32, background: meta.bg, color: meta.col }}
                                  >
                                    <DIcon size={17} strokeWidth={2.3} />
                                  </span>
                                  {lang === 'ar' ? d.ar : d.en}
                                </span>
                                <span style={{ fontFamily: 'JetBrains Mono', color: d.color }}>
                                  {d.pct}%
                                </span>
                              </div>
                              <div className="health-track">
                                <div
                                  className="health-fill"
                                  style={{ width: `${d.pct}%`, background: d.color }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="panel">
                      <div className="panel-head" style={{ marginBottom: '10px' }}>
                        <div>
                          <h3>
                            <Sliders size={18} color="var(--cyan-accent)" /> {t.simTitle}
                          </h3>
                          <p>{t.simSub}</p>
                        </div>
                        <span className="status-badge status-healthy">
                          <Zap size={13} /> {t.simProjectedLift}: +${((aiBoost + pricingOpt * 0.5) * 2.4).toFixed(1)}M
                        </span>
                      </div>
                      <div style={{ marginBottom: '10px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', fontWeight: 700, marginBottom: '4px' }}>
                          <span>{t.aiDemandBoost}</span>
                          <span style={{ color: 'var(--cyan-accent)', fontFamily: 'JetBrains Mono' }}>+{aiBoost}%</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="40"
                          value={aiBoost}
                          onChange={(e) => {
                            setAiBoost(Number(e.target.value));
                            setOverview3DMode('towers');
                          }}
                          style={{ width: '100%' }}
                        />
                      </div>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', fontWeight: 700, marginBottom: '4px' }}>
                          <span>{t.dynamicPricing}</span>
                          <span style={{ color: 'var(--cyan-accent)', fontFamily: 'JetBrains Mono' }}>+{pricingOpt}%</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="30"
                          value={pricingOpt}
                          onChange={(e) => {
                            setPricingOpt(Number(e.target.value));
                            setOverview3DMode('towers');
                          }}
                          style={{ width: '100%' }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Live Product / SKU Matrix + Markets Risk Table */}
                <div className="two-col-grid">
                  <div className="panel">
                    <div className="panel-head">
                      <h3>
                        <ShoppingBag size={19} color="var(--cyan-accent)" /> {t.skuMatrixTitle}
                      </h3>
                      <button
                        type="button"
                        className="tool-chip-btn"
                        onClick={() => setShowAddSkuModal(true)}
                      >
                        <Plus size={15} /> {t.addSkuBtn}
                      </button>
                    </div>
                    <div className="table-scroll">
                      <table className="qm-table">
                        <thead>
                          <tr>
                            <th>{t.colProduct}</th>
                            <th>{t.colCategory}</th>
                            <th>{t.colActualRev}</th>
                            <th>{t.colAiForecast}</th>
                            <th>{t.colStock}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {allSkus.map((sku) => (
                            <tr key={sku.id}>
                              <td>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                  <span
                                    className="icon-pill"
                                    style={{ width: 32, height: 32, background: 'var(--blue-soft)', color: 'var(--cyan-accent)' }}
                                  >
                                    <ShoppingBag size={15} />
                                  </span>
                                  <div>
                                    <strong>{lang === 'ar' ? sku.nameAr : sku.nameEn}</strong>
                                    <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', fontFamily: 'JetBrains Mono' }}>
                                      {sku.id}
                                    </div>
                                  </div>
                                </div>
                              </td>
                              <td>{lang === 'ar' ? sku.catAr : sku.catEn}</td>
                              <td style={{ fontFamily: 'JetBrains Mono', fontWeight: 700 }}>
                                ${sku.actual.toFixed(1)}M
                              </td>
                              <td style={{ fontFamily: 'JetBrains Mono', fontWeight: 700, color: 'var(--cyan-accent)' }}>
                                ${(sku.forecast * (1 + (aiBoost + pricingOpt * 0.4) / 100)).toFixed(1)}M
                              </td>
                              <td>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                                  <span className={`status-badge ${statusBadgeClass(sku.status)}`}>
                                    {sku.stockPct}% · {translateStatus(sku.status)}
                                  </span>
                                  {sku.status === 'High risk' && (
                                    <button
                                      type="button"
                                      className="tool-chip-btn"
                                      style={{ padding: '4px 9px', fontSize: '0.74rem' }}
                                      onClick={() => handleRestockSku(sku)}
                                    >
                                      <Package size={13} /> {t.restockBtn}
                                    </button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                    <div className="panel">
                      <div className="panel-head">
                        <h3>
                          <BarChart3 size={19} color="var(--cyan-accent)" /> {t.marketsMonitoredTitle}
                        </h3>
                      </div>
                      <div className="table-scroll">
                        <table className="qm-table">
                          <thead>
                            <tr>
                              <th>{t.colMarket}</th>
                              <th>{t.colRiskScore}</th>
                              <th>{t.colChange}</th>
                              <th>{t.colStatus}</th>
                            </tr>
                          </thead>
                          <tbody>
                            {liveMarkets.map((row) => {
                              const st = getRiskStatus(row.score);
                              return (
                                <tr key={row.id}>
                                  <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                      <MapPin size={15} color="var(--cyan-accent)" />
                                      <strong>{lang === 'ar' ? row.ar : row.en}</strong>
                                    </div>
                                  </td>
                                  <td style={{ fontFamily: 'JetBrains Mono', fontWeight: 700 }}>
                                    {row.score}
                                  </td>
                                  <td style={{ fontFamily: 'JetBrains Mono' }}>{row.change}</td>
                                  <td>
                                    <span className={`status-badge ${st.cls}`}>{st.label}</span>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Live Executive Audit Log */}
                    <div className="panel">
                      <div className="panel-head" style={{ marginBottom: '10px' }}>
                        <h3>
                          <History size={18} color="var(--cyan-accent)" /> {t.auditLogTitle}
                        </h3>
                      </div>
                      {auditLogs.length === 0 ? (
                        <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                          {t.auditLogEmpty}
                        </p>
                      ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          {auditLogs.map((log) => (
                            <div
                              key={log.id}
                              style={{
                                padding: '9px 12px',
                                borderRadius: '11px',
                                background: 'var(--bg-subtle)',
                                border: '1px solid var(--border-color)',
                                fontSize: '0.82rem',
                                display: 'flex',
                                justifyContent: 'space-between',
                                gap: '10px',
                              }}
                            >
                              <span>{lang === 'ar' ? log.ar : log.en}</span>
                              <span style={{ fontFamily: 'JetBrains Mono', color: 'var(--cyan-accent)', flexShrink: 0 }}>
                                {log.ts}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* ==================== DEPARTMENT DASHBOARDS ==================== */}
            {currentDept && (
              <>
                <div className="kpi-grid-4">
                  {currentDept.kpis.map((k, idx) => {
                    const kpiIcons = [BarChart3, Briefcase, Activity, Award];
                    const KIcon = kpiIcons[idx % kpiIcons.length];
                    return (
                      <div key={idx} className="kpi-box">
                        <div className="kpi-top-row">
                          <span className="kpi-label">
                            {lang === 'ar' ? k.labelAr : k.labelEn}
                          </span>
                          <div className="icon-pill" style={{ background: 'var(--blue-soft)', color: 'var(--cyan-accent)' }}>
                            <KIcon size={19} />
                          </div>
                        </div>
                        <div className="kpi-val">{lang === 'ar' ? k.valAr : k.valEn}</div>
                        <div
                          className={`kpi-delta ${
                            k.tone === 'up'
                              ? 'delta-up-good'
                              : k.tone === 'bad'
                              ? 'delta-bad'
                              : k.tone === 'warn'
                              ? 'delta-warn'
                              : 'delta-info'
                          }`}
                        >
                          {lang === 'ar' ? k.deltaAr : k.deltaEn}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="ai-banner">
                  <div>
                    <div className="ai-banner-tag">
                      <Sparkles size={15} />{' '}
                      {lang === 'ar' ? currentDept.agentTagAr : currentDept.agentTagEn}
                    </div>
                    <p>{lang === 'ar' ? currentDept.insightAr : currentDept.insightEn}</p>
                  </div>
                  <button
                    type="button"
                    className="btn-cyan-primary"
                    onClick={() => setActiveTab('risk')}
                  >
                    <ShieldAlert size={17} /> {t.viewRiskCenter}
                  </button>
                </div>

                <div className="two-col-grid">
                  <div className="panel">
                    <div className="panel-head">
                      <h3>
                        <TrendingUp size={18} color="var(--cyan-accent)" />{' '}
                        {lang === 'ar' ? currentDept.chartTitleAr : currentDept.chartTitleEn}
                      </h3>
                    </div>
                    <TrendChart12M
                      series={currentDept.series}
                      unitPrefix={currentDept.unitPrefix}
                      unitSuffix={currentDept.unitSuffix}
                      lang={lang}
                    />
                  </div>

                  <div className="panel">
                    <div className="panel-head">
                      <h3>
                        <Globe size={18} color="var(--cyan-accent)" />{' '}
                        {lang === 'ar' ? currentDept.tableTitleAr : currentDept.tableTitleEn}
                      </h3>
                    </div>
                    <div className="table-scroll">
                      <table className="qm-table">
                        <thead>
                          <tr>
                            <th>{t.colMarket}</th>
                            <th>{lang === 'ar' ? currentDept.col2Ar : currentDept.col2En}</th>
                            <th>{t.colChange}</th>
                            <th>{t.colStatus}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {currentDept.rows.map((r, i) => (
                            <tr key={i}>
                              <td>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                  <MapPin size={15} color="var(--cyan-accent)" />
                                  <strong>{lang === 'ar' ? r.marketAr : r.marketEn}</strong>
                                </div>
                              </td>
                              <td style={{ fontFamily: 'JetBrains Mono', fontWeight: 700 }}>
                                {r.valAr ? (lang === 'ar' ? r.valAr : r.valEn) : r.val}
                              </td>
                              <td style={{ fontFamily: 'JetBrains Mono' }}>
                                {r.changeAr ? (lang === 'ar' ? r.changeAr : r.changeEn) : r.change}
                              </td>
                              <td>
                                <span className={`status-badge ${statusBadgeClass(r.status)}`}>
                                  {translateStatus(r.status)}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* ==================== RISK CENTER ==================== */}
            {activeTab === 'risk' && (
              <div className="risk-cards-grid">
                {RISK_ACTIONS_DATA.map((base) => {
                  const mk = workspace.marketsOverview.find((m) => m.id === base.id);
                  const sc = mk ? mk.score : base.score;
                  const sm = riskSummary(base.id, sc);
                  const item = { ...base, score: sc, level: sc >= 80 ? 'High risk' : 'Watch', summaryEn: sm.en, summaryAr: sm.ar };
                  const isApproved = approvedIds.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      className={`risk-card ${item.level === 'High risk' ? 'high' : 'watch'}`}
                    >
                      <div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '12px',
                          }}
                        >
                          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.15rem' }}>
                            <AlertTriangle
                              size={20}
                              color={item.level === 'High risk' ? 'var(--risk-high)' : 'var(--risk-watch)'}
                            />
                            {lang === 'ar' ? item.marketAr : item.marketEn}
                          </h3>
                          <span
                            className={`status-badge ${
                              item.level === 'High risk' ? 'status-high' : 'status-watch'
                            }`}
                          >
                            {translateStatus(item.level)} · {isApproved ? Math.max(24, item.score - item.riskDrop * 4) : item.score}
                          </span>
                        </div>
                        <p style={{ fontWeight: 700, marginBottom: '10px' }}>
                          {lang === 'ar' ? item.summaryAr : item.summaryEn}
                        </p>
                        <p style={{ fontSize: '0.89rem', color: 'var(--text-secondary)' }}>
                          {lang === 'ar' ? item.recAr : item.recEn}
                        </p>
                      </div>

                      <div>
                        <button
                          type="button"
                          className="btn-cyan-primary"
                          style={
                            isApproved
                              ? { background: '#10b981', boxShadow: 'none', cursor: 'default' }
                              : {}
                          }
                          onClick={() => handleApproveAction(item)}
                        >
                          {isApproved ? (
                            <>
                              <CheckCircle2 size={17} /> {t.actionApproved}
                            </>
                          ) : (
                            <>
                              <ShieldCheck size={17} /> {t.approveAction}
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* ==================== ALERTS & NOTIFICATIONS ==================== */}
            {activeTab === 'alerts' && (
              <div className="panel">
                <div className="panel-head">
                  <div>
                    <h3>
                      <Bell size={18} color="var(--cyan-accent)" /> {t.navAlerts}
                    </h3>
                  </div>

                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {[
                      { key: 'All', label: t.allFilter },
                      { key: 'High risk', label: t.statusHigh },
                      { key: 'Watch', label: t.statusWatch },
                      { key: 'Info', label: t.infoFilter },
                    ].map((f) => (
                      <button
                        key={f.key}
                        type="button"
                        className="tool-chip-btn"
                        style={
                          alertFilter === f.key
                            ? { borderColor: 'var(--cyan-accent)', color: 'var(--cyan-accent)' }
                            : {}
                        }
                        onClick={() => setAlertFilter(f.key)}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {workspace.alerts.filter(
                    (a) => alertFilter === 'All' || a.severity === alertFilter
                  ).map((al) => (
                    <div
                      key={al.id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '12px',
                        padding: '15px 18px',
                        borderRadius: '15px',
                        background: 'var(--bg-subtle)',
                        border: '1px solid var(--border-color)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                        <span
                          className={`status-badge ${
                            al.severity === 'High risk'
                              ? 'status-high'
                              : al.severity === 'Watch'
                              ? 'status-watch'
                              : 'status-healthy'
                          }`}
                        >
                          {al.severity === 'Info' ? t.infoFilter : translateStatus(al.severity)}
                        </span>
                        <strong>{lang === 'ar' ? al.titleAr : al.titleEn}</strong>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                          <Clock size={14} />
                          {lang === 'ar' ? `${al.agentAr} · ${al.timeAr}` : `${al.agentEn} · ${al.timeEn}`}
                        </span>
                        <button
                          type="button"
                          className="tool-chip-btn"
                          onClick={() => setActiveTab(al.target)}
                        >
                          {t.inspectBtn}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ==================== 11 AI AGENTS ==================== */}
            {activeTab === 'agents' && (
              <>
                <div className="panel">
                  <div className="panel-head">
                    <div>
                      <h3>
                        <Cpu size={18} color="var(--cyan-accent)" /> {t.orchestratorTitle}
                      </h3>
                      <p>{t.orchestratorSub}</p>
                    </div>
                  </div>
                  <div className="viewport-3d" style={{ height: '310px' }}>
                    <AgentsOrchestrator3D />
                    <div className="hud-pill-overlay">
                      <span className="hud-chip">{t.liveAgentsOnline}</span>
                      <span className="hud-chip" style={{ color: 'var(--cyan-accent)' }}>
                        {t.messageBusActive}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="agents-grid">
                  {ELEVEN_AGENTS_DATA.map((ag) => {
                    const AgIcon = ag.icon;
                    return (
                      <div key={ag.nameEn} className="agent-card">
                        <div
                          className="icon-pill"
                          style={{ background: `${ag.color}22`, color: ag.color, width: 42, height: 42 }}
                        >
                          <AgIcon size={20} />
                        </div>
                        <div style={{ flex: 1 }}>
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: '8px',
                              marginBottom: '6px',
                            }}
                          >
                            <strong>{lang === 'ar' ? ag.nameAr : ag.nameEn}</strong>
                            <span className="status-badge status-healthy">● {t.agentActiveBadge}</span>
                          </div>
                          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                            {lang === 'ar' ? ag.roleAr : ag.roleEn}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            {/* ==================== REPORTS / MY REPORTS ==================== */}
            {activeTab === 'reports' && (
              <>
                <div className="ai-banner">
                  <div>
                    <div className="ai-banner-tag">
                      <ShieldCheck size={15} /> {t.rbacBannerTag}
                    </div>
                    <p>{userRole === 'admin' ? t.rbacAdminNote : t.rbacMgrNote}</p>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      type="button"
                      className="tool-chip-btn"
                      style={
                        userRole === 'admin'
                          ? { borderColor: 'var(--cyan-accent)', color: 'var(--cyan-accent)' }
                          : {}
                      }
                      onClick={() => setUserRole('admin')}
                    >
                      {t.adminView}
                    </button>
                    <button
                      type="button"
                      className="tool-chip-btn"
                      style={
                        userRole === 'sales_manager'
                          ? { borderColor: 'var(--cyan-accent)', color: 'var(--cyan-accent)' }
                          : {}
                      }
                      onClick={() => setUserRole('sales_manager')}
                    >
                      {t.salesMgrView}
                    </button>
                  </div>
                </div>

                <div className="two-col-grid">
                  <div className="panel">
                    <div className="panel-head">
                      <h3>
                        <FileText size={18} color="var(--cyan-accent)" /> {t.navReports}
                      </h3>
                    </div>
                    <div className="table-scroll">
                      <table className="qm-table">
                        <thead>
                          <tr>
                            <th>{t.navReports}</th>
                            <th>{t.formatLbl}</th>
                            <th>{t.periodLbl}</th>
                            <th>{t.colStatus}</th>
                            <th>{t.downloadCol}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {(userRole === 'admin' ? adminReports : salesReports).map((rep, idx) => (
                            <tr key={idx}>
                              <td>
                                <strong>{lang === 'ar' ? rep.nameAr : rep.nameEn}</strong>
                              </td>
                              <td style={{ fontFamily: 'JetBrains Mono' }}>{rep.format}</td>
                              <td style={{ color: 'var(--text-secondary)' }}>
                                {lang === 'ar' ? rep.genAr : rep.genEn}
                              </td>
                              <td>
                                <span
                                  className={`status-badge ${
                                    rep.status === 'Ready' ? 'status-healthy' : 'status-watch'
                                  }`}
                                >
                                  {rep.status === 'Ready' ? t.statusReady : t.statusGenerating}
                                </span>
                              </td>
                              <td>
                                <button
                                  type="button"
                                  className="tool-chip-btn"
                                  onClick={() => handleDownloadRealReport(rep)}
                                >
                                  <Download size={15} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="panel">
                    <div className="panel-head">
                      <h3>{t.genReportTitle}</h3>
                    </div>
                    <form onSubmit={handleGenerateReport}>
                      <div style={{ marginBottom: '14px' }}>
                        <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>
                          {t.departmentLbl}
                        </label>
                        {userRole === 'admin' ? (
                          <select
                            className="qm-input"
                            value={repDept}
                            onChange={(e) => setRepDept(e.target.value)}
                          >
                            <option value="all">{t.allDepts}</option>
                            <option value="Sales">{t.navSales}</option>
                            <option value="Finance">{t.navFinance}</option>
                            <option value="Inventory">{t.navInventory}</option>
                            <option value="HR">{t.navHR}</option>
                          </select>
                        ) : (
                          <input type="text" className="qm-input" value={t.navSales} disabled />
                        )}
                      </div>

                      <div style={{ marginBottom: '14px' }}>
                        <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>
                          {t.periodLbl}
                        </label>
                        <select
                          className="qm-input"
                          value={repPeriod}
                          onChange={(e) => setRepPeriod(e.target.value)}
                        >
                          <option value="30d">{t.last30Days}</option>
                          <option value="q4">{t.lastQuarter}</option>
                          <option value="12m">{t.last12Months}</option>
                        </select>
                      </div>

                      <div style={{ marginBottom: '16px' }}>
                        <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>
                          {t.formatLbl}
                        </label>
                        <select
                          className="qm-input"
                          value={repFormat}
                          onChange={(e) => setRepFormat(e.target.value)}
                        >
                          <option value="PDF">PDF</option>
                          <option value="Excel">Excel</option>
                        </select>
                      </div>

                      <button type="submit" className="btn-cyan-primary" style={{ width: '100%' }}>
                        {t.generateBtn}
                      </button>
                    </form>
                  </div>
                </div>
              </>
            )}

            {/* ==================== AI ASSISTANT ==================== */}
            {activeTab === 'assistant' && (
              <div className="panel chat-box">
                <div className="panel-head">
                  <div>
                    <h3>
                      <Bot size={18} color="var(--cyan-accent)" /> {t.navAssistant}
                    </h3>
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {(lang === 'ar'
                      ? [
                          'ما هي الأسواق عالية المخاطر؟',
                          'تقرير الموارد البشرية والاستقالات',
                          'كيف هو وضع التدفق النقدي؟',
                          'حالة مخزون منتجات السويدي',
                        ]
                      : [
                          'Which markets are at risk?',
                          'HR attrition & workforce status',
                          'How is cash flow?',
                          'Check Elsewedy cables stock',
                        ]
                    ).map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        className="tool-chip-btn"
                        onClick={() => handleSendChat(chip)}
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="chat-messages">
                  {chatHistory.map((m, i) => (
                    <div
                      key={i}
                      className={`msg-bubble ${m.sender === 'ai' ? 'msg-ai' : 'msg-user'}`}
                    >
                      {m.text}
                    </div>
                  ))}
                </div>

                <form
                  className="chat-input-bar"
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendChat();
                  }}
                >
                  <input
                    type="text"
                    className="qm-input"
                    placeholder={t.chatPlaceholder}
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                  />
                  <button type="submit" className="btn-cyan-primary">
                    <Send size={16} /> {t.sendBtn}
                  </button>
                </form>
              </div>
            )}

            {/* ==================== PROFILE & SETTINGS ==================== */}
            {activeTab === 'settings' && (
              <div className="two-col-grid">
                <div className="panel">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: 16,
                        background: 'linear-gradient(135deg, #0ea5e9, #2563eb)',
                        color: '#fff',
                        display: 'grid',
                        placeItems: 'center',
                        fontWeight: 800,
                        fontSize: '1.2rem',
                      }}
                    >
                      {currentUser?.initials || 'QM'}
                    </div>
                    <div>
                      <h3>{currentUser?.name || compDisplayName}</h3>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        {compDisplayName} • {currentUser?.email || 'executive@quadramind.ai'}
                      </p>
                    </div>
                  </div>

                  <div className="panel-head">
                    <h3>{t.riskThresholds}</h3>
                  </div>

                  <div style={{ marginBottom: '14px' }}>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 700, marginBottom: '6px' }}>
                      {t.highRiskAbove}: {highThreshold}
                    </label>
                    <input
                      type="range"
                      min="65"
                      max="95"
                      value={highThreshold}
                      onChange={(e) => setHighThreshold(Number(e.target.value))}
                      style={{ width: '100%' }}
                    />
                  </div>

                  <div style={{ marginBottom: '18px' }}>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 700, marginBottom: '6px' }}>
                      {t.watchAbove}: {watchThreshold}
                    </label>
                    <input
                      type="range"
                      min="30"
                      max="64"
                      value={watchThreshold}
                      onChange={(e) => setWatchThreshold(Number(e.target.value))}
                      style={{ width: '100%' }}
                    />
                  </div>

                  <div className="panel-head">
                    <h3>{t.notifications}</h3>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                      <span>{t.emailAlerts}</span>
                      <input type="checkbox" checked={notifEmail} onChange={(e) => setNotifEmail(e.target.checked)} />
                    </label>
                    <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                      <span>{t.criticalAlerts}</span>
                      <input type="checkbox" checked={notifCritical} onChange={(e) => setNotifCritical(e.target.checked)} />
                    </label>
                    <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                      <span>{t.weeklyReport}</span>
                      <input type="checkbox" checked={notifWeekly} onChange={(e) => setNotifWeekly(e.target.checked)} />
                    </label>
                  </div>
                </div>

                <div className="panel">
                  <div className="panel-head">
                    <h3>{t.preferences}</h3>
                  </div>

                  {/* Custom Company Logo Control */}
                  <div style={{ marginBottom: '18px', padding: '14px', borderRadius: '14px', background: 'var(--bg-subtle)', border: '1px solid var(--border-color)' }}>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 700, marginBottom: '10px' }}>
                      {t.companyLogoLbl}
                    </label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                      <QuadraMindLogo size={46} customSrc={customLogoUrl} />
                      <button
                        type="button"
                        className="btn-cyan-primary"
                        style={{ padding: '9px 15px', fontSize: '0.84rem' }}
                        onClick={() => logoFileInputRef.current?.click()}
                      >
                        <Upload size={15} /> {t.uploadLogoBtn}
                      </button>
                      {customLogoUrl && (
                        <button
                          type="button"
                          className="tool-chip-btn"
                          onClick={handleResetLogo}
                        >
                          {t.resetLogoBtn}
                        </button>
                      )}
                    </div>
                  </div>

                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 700, marginBottom: '6px' }}>
                      {t.languageLbl}
                    </label>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        type="button"
                        className="tool-chip-btn"
                        style={lang === 'ar' ? { borderColor: 'var(--cyan-accent)', color: 'var(--cyan-accent)' } : {}}
                        onClick={() => setLang('ar')}
                      >
                        العربية
                      </button>
                      <button
                        type="button"
                        className="tool-chip-btn"
                        style={lang === 'en' ? { borderColor: 'var(--cyan-accent)', color: 'var(--cyan-accent)' } : {}}
                        onClick={() => setLang('en')}
                      >
                        English
                      </button>
                    </div>
                  </div>

                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 700, marginBottom: '6px' }}>
                      {t.themeLbl}
                    </label>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        type="button"
                        className="tool-chip-btn"
                        style={theme === 'light' ? { borderColor: 'var(--cyan-accent)', color: 'var(--cyan-accent)' } : {}}
                        onClick={() => setTheme('light')}
                      >
                        {t.lightLbl}
                      </button>
                      <button
                        type="button"
                        className="tool-chip-btn"
                        style={theme === 'dark' ? { borderColor: 'var(--cyan-accent)', color: 'var(--cyan-accent)' } : {}}
                        onClick={() => setTheme('dark')}
                      >
                        {t.darkLbl}
                      </button>
                    </div>
                  </div>

                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 700, marginBottom: '6px' }}>
                      {t.fontSizeLbl}
                    </label>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {[
                        { label: 'A', size: 14 },
                        { label: 'A', size: 16 },
                        { label: 'A', size: 18 },
                      ].map((f, idx) => (
                        <button
                          key={f.size}
                          type="button"
                          className="tool-chip-btn"
                          style={{
                            fontSize: `${0.78 + idx * 0.14}rem`,
                            ...(fontScale === f.size
                              ? { borderColor: 'var(--cyan-accent)', color: 'var(--cyan-accent)' }
                              : {}),
                          }}
                          onClick={() => setFontScale(f.size)}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 700, marginBottom: '6px' }}>
                      {t.timeZoneLbl}
                    </label>
                    <input type="text" className="qm-input" value={t.timeZoneVal} readOnly />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 700, marginBottom: '6px' }}>
                      {t.reportsAccessLbl}
                    </label>
                    <input
                      type="text"
                      className="qm-input"
                      value={userRole === 'admin' ? t.allDepts : t.navSales}
                      readOnly
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ==================== USER FLOW ==================== */}
            {activeTab === 'flow' && (
              <div className="panel">
                <div className="panel-head">
                  <div>
                    <h3>{t.flowTitle}</h3>
                    <p>{t.flowSub}</p>
                  </div>
                </div>

                <div className="flow-steps">
                  {FLOW_STEPS_DATA.map((node) => (
                    <div
                      key={node.step}
                      className="flow-node"
                      onClick={() => {
                        if (node.screen === 'welcome' || node.screen === 'signup') {
                          setAuthScreen(node.screen);
                        } else {
                          setActiveTab(node.screen);
                        }
                      }}
                    >
                      <div
                        style={{
                          fontFamily: 'JetBrains Mono, Cairo',
                          fontSize: '0.76rem',
                          fontWeight: 800,
                          color: 'var(--cyan-accent)',
                          marginBottom: '6px',
                        }}
                      >
                        {t.stepWord} {node.step}
                      </div>
                      <h4 style={{ marginBottom: '6px' }}>
                        {lang === 'ar' ? node.titleAr : node.titleEn}
                      </h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        {lang === 'ar' ? node.descAr : node.descEn}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Add Live Product Modal */}
      {showAddSkuModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(4, 9, 23, 0.72)',
            backdropFilter: 'blur(8px)',
            zIndex: 60,
            display: 'grid',
            placeItems: 'center',
            padding: '20px',
          }}
          onClick={() => setShowAddSkuModal(false)}
        >
          <div
            className="panel"
            style={{ maxWidth: '420px', width: '100%' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="panel-head">
              <h3>{t.addSkuBtn}</h3>
            </div>
            <form onSubmit={handleAddSku}>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '5px' }}>
                  {t.colProduct}
                </label>
                <input
                  type="text"
                  className="qm-input"
                  placeholder={t.modalProductPh}
                  value={newSkuName}
                  onChange={(e) => setNewSkuName(e.target.value)}
                  required
                />
              </div>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '5px' }}>
                  {t.colCategory}
                </label>
                <select
                  className="qm-input"
                  value={newSkuCat}
                  onChange={(e) => setNewSkuCat(e.target.value)}
                >
                  <option value="Cables">{t.catCables}</option>
                  <option value="Transformers">{t.catTransformers}</option>
                  <option value="Meters">{t.catMeters}</option>
                </select>
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '5px' }}>
                  {t.colActualRev} ($M)
                </label>
                <input
                  type="number"
                  step="0.1"
                  className="qm-input"
                  value={newSkuRev}
                  onChange={(e) => setNewSkuRev(e.target.value)}
                  required
                />
              </div>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="tool-chip-btn"
                  onClick={() => setShowAddSkuModal(false)}
                >
                  {t.cancelBtn}
                </button>
                <button type="submit" className="btn-cyan-primary">
                  <Check size={16} /> {t.saveBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
