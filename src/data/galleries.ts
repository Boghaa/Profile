// Curated, publication-cleared screenshot galleries per case study.
// Demo/prototype captures use sample data — never present their figures as outcomes.
export type GalleryItem = { src: string; caption: string; captionAr: string; w: number; h: number };
export type GalleryGroup = { id: string; label: string; labelAr: string; frame: "desktop" | "mobile"; items: GalleryItem[] };

export const galleries: Record<string, GalleryGroup[]> = {
 "sama": [
  {
   "id": "mobile",
   "label": "Mobile-first app",
   "labelAr": "التطبيق (موبايل)",
   "frame": "mobile",
   "items": [
    {
     "src": "/projects/sama/mobile-home.webp",
     "caption": "Home",
     "captionAr": "الرئيسية",
     "w": 860,
     "h": 1864
    },
    {
     "src": "/projects/sama/mobile-areas.webp",
     "caption": "Areas",
     "captionAr": "المناطق",
     "w": 860,
     "h": 1864
    },
    {
     "src": "/projects/sama/mobile-assistant.webp",
     "caption": "AI travel assistant",
     "captionAr": "مساعد السفر الذكي",
     "w": 860,
     "h": 1864
    },
    {
     "src": "/projects/sama/mobile-destinations.webp",
     "caption": "Destinations",
     "captionAr": "الوجهات",
     "w": 860,
     "h": 1864
    },
    {
     "src": "/projects/sama/mobile-discover.webp",
     "caption": "Discover",
     "captionAr": "الاستكشاف",
     "w": 860,
     "h": 1864
    },
    {
     "src": "/projects/sama/mobile-hotels.webp",
     "caption": "Hotels",
     "captionAr": "الفنادق",
     "w": 860,
     "h": 1864
    },
    {
     "src": "/projects/sama/mobile-packages.webp",
     "caption": "Packages",
     "captionAr": "الباقات",
     "w": 860,
     "h": 1864
    },
    {
     "src": "/projects/sama/mobile-planning.webp",
     "caption": "Trip planning",
     "captionAr": "تخطيط الرحلة",
     "w": 860,
     "h": 1864
    },
    {
     "src": "/projects/sama/mobile-reels.webp",
     "caption": "Reels",
     "captionAr": "الريلز",
     "w": 860,
     "h": 1864
    },
    {
     "src": "/projects/sama/mobile-search.webp",
     "caption": "Search",
     "captionAr": "البحث",
     "w": 860,
     "h": 1864
    }
   ]
  },
  {
   "id": "web",
   "label": "Desktop travel website",
   "labelAr": "موقع السفر (ديسكتوب)",
   "frame": "desktop",
   "items": [
    {
     "src": "/projects/sama/web-home.webp",
     "caption": "Home",
     "captionAr": "الرئيسية",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/sama/web-destinations-dubai.webp",
     "caption": "Destination — Dubai",
     "captionAr": "وجهة دبي",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/sama/web-destinations-istanbul.webp",
     "caption": "Destination — Istanbul",
     "captionAr": "وجهة إسطنبول",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/sama/web-home-section-1.webp",
     "caption": "Homepage — featured offers",
     "captionAr": "الرئيسية — العروض المميزة",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/sama/web-home-section-2.webp",
     "caption": "Homepage — package discovery",
     "captionAr": "الرئيسية — استكشاف الباقات",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/sama/web-home-section-3.webp",
     "caption": "Homepage — destinations",
     "captionAr": "الرئيسية — الوجهات",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/sama/web-packages-dubai-family.webp",
     "caption": "Package detail — Dubai family",
     "captionAr": "تفاصيل باقة — دبي للعائلات",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/sama/web-packages-istanbul-honeymoon.webp",
     "caption": "Package detail — Istanbul honeymoon",
     "captionAr": "تفاصيل باقة — شهر عسل إسطنبول",
     "w": 1600,
     "h": 1000
    }
   ]
  }
 ],
 "braces": [
  {
   "id": "web",
   "label": "Public web & AI interface",
   "labelAr": "الموقع العام وواجهة الذكاء الاصطناعي",
   "frame": "desktop",
   "items": [
    {
     "src": "/projects/braces/web-home.webp",
     "caption": "Home",
     "captionAr": "الرئيسية",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/braces/web-about.webp",
     "caption": "About page",
     "captionAr": "صفحة من نحن",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/braces/web-ai-assistant.webp",
     "caption": "AI assistant interface",
     "captionAr": "واجهة المساعد الذكي",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/braces/web-arabic-ai.webp",
     "caption": "Arabic AI interface",
     "captionAr": "واجهة الذكاء الاصطناعي بالعربية",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/braces/web-arabic-home.webp",
     "caption": "Arabic homepage",
     "captionAr": "الصفحة الرئيسية بالعربية",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/braces/web-erp-services.webp",
     "caption": "ERP services",
     "captionAr": "خدمات ERP",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/braces/web-projects.webp",
     "caption": "Projects",
     "captionAr": "المشاريع",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/braces/web-services.webp",
     "caption": "Services",
     "captionAr": "الخدمات",
     "w": 1600,
     "h": 1000
    }
   ]
  }
 ],
 "hr": [
  {
   "id": "manager",
   "label": "Manager mobile journey (demo)",
   "labelAr": "رحلة المدير على الموبايل (عرض تجريبي)",
   "frame": "mobile",
   "items": [
    {
     "src": "/projects/hr/mobile-manager-home.webp",
     "caption": "Home",
     "captionAr": "الرئيسية",
     "w": 860,
     "h": 1864
    },
    {
     "src": "/projects/hr/mobile-manager-attendance-approvals.webp",
     "caption": "Attendance approvals",
     "captionAr": "موافقات الحضور",
     "w": 860,
     "h": 1864
    },
    {
     "src": "/projects/hr/mobile-manager-attendance.webp",
     "caption": "Attendance",
     "captionAr": "الحضور",
     "w": 860,
     "h": 1864
    },
    {
     "src": "/projects/hr/mobile-manager-department-payroll.webp",
     "caption": "Department payroll",
     "captionAr": "رواتب القسم",
     "w": 860,
     "h": 1864
    },
    {
     "src": "/projects/hr/mobile-manager-leave-approvals.webp",
     "caption": "Leave approvals",
     "captionAr": "موافقات الإجازات",
     "w": 860,
     "h": 1864
    },
    {
     "src": "/projects/hr/mobile-manager-profile.webp",
     "caption": "Profile",
     "captionAr": "الملف الشخصي",
     "w": 860,
     "h": 1864
    },
    {
     "src": "/projects/hr/mobile-manager-reports.webp",
     "caption": "Reports",
     "captionAr": "التقارير",
     "w": 860,
     "h": 1864
    },
    {
     "src": "/projects/hr/mobile-manager-requests.webp",
     "caption": "Requests",
     "captionAr": "الطلبات",
     "w": 860,
     "h": 1864
    },
    {
     "src": "/projects/hr/mobile-manager-team-attendance.webp",
     "caption": "Team attendance",
     "captionAr": "حضور الفريق",
     "w": 860,
     "h": 1864
    },
    {
     "src": "/projects/hr/mobile-manager-team-employees.webp",
     "caption": "Team employees",
     "captionAr": "موظفو الفريق",
     "w": 860,
     "h": 1864
    }
   ]
  }
 ],
 "aman": [
  {
   "id": "demo",
   "label": "Interactive prototype (demo data)",
   "labelAr": "نموذج تفاعلي (بيانات تجريبية)",
   "frame": "desktop",
   "items": [
    {
     "src": "/projects/aman/home.webp",
     "caption": "Home",
     "captionAr": "الرئيسية",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aman/approvals.webp",
     "caption": "Approvals",
     "captionAr": "الموافقات",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aman/audit.webp",
     "caption": "Audit trail",
     "captionAr": "سجل التدقيق",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aman/branches.webp",
     "caption": "Branches",
     "captionAr": "الفروع",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aman/finance.webp",
     "caption": "Finance",
     "captionAr": "المالية",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aman/hr.webp",
     "caption": "HR",
     "captionAr": "الموارد البشرية",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aman/inventory.webp",
     "caption": "Inventory",
     "captionAr": "المخزون",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aman/pos.webp",
     "caption": "Point of sale",
     "captionAr": "نقطة البيع",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aman/production.webp",
     "caption": "Production orders",
     "captionAr": "أوامر الإنتاج",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aman/products.webp",
     "caption": "Products",
     "captionAr": "المنتجات",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aman/purchases.webp",
     "caption": "Purchases",
     "captionAr": "المشتريات",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aman/quality.webp",
     "caption": "Quality control",
     "captionAr": "مراقبة الجودة",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aman/reports.webp",
     "caption": "Reports",
     "captionAr": "التقارير",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aman/sales.webp",
     "caption": "Sales",
     "captionAr": "المبيعات",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aman/settings.webp",
     "caption": "Settings",
     "captionAr": "الإعدادات",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aman/transfers.webp",
     "caption": "Inventory transfers",
     "captionAr": "تحويلات المخزون",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aman/treasury.webp",
     "caption": "Treasury",
     "captionAr": "الخزينة",
     "w": 1600,
     "h": 1000
    }
   ]
  }
 ],
 "aredo": [
  {
   "id": "demo",
   "label": "Interactive prototype (demo data)",
   "labelAr": "نموذج تفاعلي (بيانات تجريبية)",
   "frame": "desktop",
   "items": [
    {
     "src": "/projects/aredo/dashboard.webp",
     "caption": "Dashboard",
     "captionAr": "لوحة التحكم",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aredo/appointments.webp",
     "caption": "Appointments",
     "captionAr": "المواعيد",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aredo/calendar.webp",
     "caption": "Calendar",
     "captionAr": "التقويم",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aredo/cashboxes.webp",
     "caption": "Cashboxes",
     "captionAr": "الخزائن",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aredo/financial-report.webp",
     "caption": "Financial report",
     "captionAr": "التقرير المالي",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aredo/inventory.webp",
     "caption": "Inventory",
     "captionAr": "المخزون",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aredo/invoices.webp",
     "caption": "Invoices",
     "captionAr": "الفواتير",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aredo/patients.webp",
     "caption": "Patients",
     "captionAr": "المرضى",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aredo/providers.webp",
     "caption": "Providers",
     "captionAr": "مقدمو الخدمة",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aredo/reception.webp",
     "caption": "Reception",
     "captionAr": "الاستقبال",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aredo/salaries.webp",
     "caption": "Salaries",
     "captionAr": "الرواتب",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aredo/services.webp",
     "caption": "Services",
     "captionAr": "الخدمات",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aredo/settings.webp",
     "caption": "Settings",
     "captionAr": "الإعدادات",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/aredo/suppliers.webp",
     "caption": "Suppliers",
     "captionAr": "الموردون",
     "w": 1600,
     "h": 1000
    }
   ]
  }
 ],
 "dr-saif": [
  {
   "id": "demo",
   "label": "Interactive prototype (demo data)",
   "labelAr": "نموذج تفاعلي (بيانات تجريبية)",
   "frame": "desktop",
   "items": [
    {
     "src": "/projects/dr-saif/home.webp",
     "caption": "Home",
     "captionAr": "الرئيسية",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/dr-saif/appointments.webp",
     "caption": "Appointments",
     "captionAr": "المواعيد",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/dr-saif/audit-log.webp",
     "caption": "Audit log",
     "captionAr": "سجل التدقيق",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/dr-saif/calendar.webp",
     "caption": "Calendar",
     "captionAr": "التقويم",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/dr-saif/cashboxes.webp",
     "caption": "Cashboxes",
     "captionAr": "الخزائن",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/dr-saif/clients.webp",
     "caption": "Clients",
     "captionAr": "العملاء",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/dr-saif/departments.webp",
     "caption": "Departments",
     "captionAr": "الأقسام",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/dr-saif/doctor-portal.webp",
     "caption": "Doctor portal",
     "captionAr": "بوابة الطبيب",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/dr-saif/employees.webp",
     "caption": "Employees",
     "captionAr": "الموظفون",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/dr-saif/finance.webp",
     "caption": "Finance",
     "captionAr": "المالية",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/dr-saif/invoices.webp",
     "caption": "Invoices",
     "captionAr": "الفواتير",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/dr-saif/payroll.webp",
     "caption": "Payroll",
     "captionAr": "الرواتب",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/dr-saif/providers.webp",
     "caption": "Providers",
     "captionAr": "مقدمو الخدمة",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/dr-saif/purchase-returns.webp",
     "caption": "Purchase returns",
     "captionAr": "مرتجعات المشتريات",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/dr-saif/purchases.webp",
     "caption": "Purchases",
     "captionAr": "المشتريات",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/dr-saif/receipts.webp",
     "caption": "Receipts",
     "captionAr": "الإيصالات",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/dr-saif/reports.webp",
     "caption": "Reports",
     "captionAr": "التقارير",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/dr-saif/services.webp",
     "caption": "Services",
     "captionAr": "الخدمات",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/dr-saif/suppliers.webp",
     "caption": "Suppliers",
     "captionAr": "الموردون",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/dr-saif/vouchers.webp",
     "caption": "Vouchers",
     "captionAr": "السندات",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/dr-saif/whatsapp.webp",
     "caption": "WhatsApp (mock)",
     "captionAr": "واتساب (محاكاة)",
     "w": 1600,
     "h": 1000
    }
   ]
  }
 ],
 "yar": [
  {
   "id": "admin",
   "label": "Admin role (demo)",
   "labelAr": "دور المدير (عرض تجريبي)",
   "frame": "desktop",
   "items": [
    {
     "src": "/projects/yar/admin-dashboard.webp",
     "caption": "Dashboard",
     "captionAr": "لوحة التحكم",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/yar/admin-bookings.webp",
     "caption": "Bookings",
     "captionAr": "الحجوزات",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/yar/admin-cars.webp",
     "caption": "Cars",
     "captionAr": "السيارات",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/yar/admin-content.webp",
     "caption": "Content (CMS)",
     "captionAr": "المحتوى (CMS)",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/yar/admin-hotels.webp",
     "caption": "Hotels",
     "captionAr": "الفنادق",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/yar/admin-inbox.webp",
     "caption": "Inbox",
     "captionAr": "صندوق الوارد",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/yar/admin-packages.webp",
     "caption": "Packages",
     "captionAr": "الباقات",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/yar/admin-pricing.webp",
     "caption": "Pricing",
     "captionAr": "التسعير",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/yar/admin-provider-ops.webp",
     "caption": "Provider operations",
     "captionAr": "عمليات المزودين",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/yar/admin-providers.webp",
     "caption": "Providers",
     "captionAr": "مقدمو الخدمة",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/yar/admin-reports.webp",
     "caption": "Reports",
     "captionAr": "التقارير",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/yar/admin-staff.webp",
     "caption": "Staff",
     "captionAr": "الموظفون",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/yar/admin-supplier-credit.webp",
     "caption": "Supplier credit",
     "captionAr": "أرصدة الموردين",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/yar/admin-tours.webp",
     "caption": "Tours",
     "captionAr": "الجولات",
     "w": 1600,
     "h": 1000
    }
   ]
  },
  {
   "id": "employee",
   "label": "Booking Employee role (demo)",
   "labelAr": "دور موظف الحجز (عرض تجريبي)",
   "frame": "desktop",
   "items": [
    {
     "src": "/projects/yar/employee-dashboard.webp",
     "caption": "Dashboard",
     "captionAr": "لوحة التحكم",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/yar/employee-bookings.webp",
     "caption": "Bookings",
     "captionAr": "الحجوزات",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/yar/employee-inbox.webp",
     "caption": "Inbox",
     "captionAr": "صندوق الوارد",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/yar/employee-supplier-credit.webp",
     "caption": "Supplier credit",
     "captionAr": "أرصدة الموردين",
     "w": 1600,
     "h": 1000
    }
   ]
  },
  {
   "id": "public",
   "label": "Public website",
   "labelAr": "الموقع العام",
   "frame": "desktop",
   "items": [
    {
     "src": "/projects/yar/public-about.webp",
     "caption": "Public site — about",
     "captionAr": "الموقع العام — من نحن",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/yar/public-contact.webp",
     "caption": "Public site — contact",
     "captionAr": "الموقع العام — تواصل",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/yar/public-support.webp",
     "caption": "Public site — support",
     "captionAr": "الموقع العام — الدعم",
     "w": 1600,
     "h": 1000
    }
   ]
  }
 ],
 "suits": [
  {
   "id": "demo",
   "label": "Interactive prototype (demo data)",
   "labelAr": "نموذج تفاعلي (بيانات تجريبية)",
   "frame": "desktop",
   "items": [
    {
     "src": "/projects/suits/home.webp",
     "caption": "Home",
     "captionAr": "الرئيسية",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/suits/cashboxes.webp",
     "caption": "Cashboxes",
     "captionAr": "الخزائن",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/suits/customers.webp",
     "caption": "Customers",
     "captionAr": "العملاء",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/suits/employees.webp",
     "caption": "Employees",
     "captionAr": "الموظفون",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/suits/expenses.webp",
     "caption": "Expenses",
     "captionAr": "المصروفات",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/suits/pos.webp",
     "caption": "Point of sale",
     "captionAr": "نقطة البيع",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/suits/purchases.webp",
     "caption": "Purchases",
     "captionAr": "المشتريات",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/suits/reports-profit.webp",
     "caption": "Profit report",
     "captionAr": "تقرير الأرباح",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/suits/reports-revenue.webp",
     "caption": "Revenue report",
     "captionAr": "تقرير الإيرادات",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/suits/reports.webp",
     "caption": "Reports",
     "captionAr": "التقارير",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/suits/sales.webp",
     "caption": "Sales",
     "captionAr": "المبيعات",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/suits/suppliers.webp",
     "caption": "Suppliers",
     "captionAr": "الموردون",
     "w": 1600,
     "h": 1000
    }
   ]
  }
 ],
 "samawa": [
  {
   "id": "site",
   "label": "Public product website",
   "labelAr": "موقع المنتج العام",
   "frame": "desktop",
   "items": [
    {
     "src": "/projects/samawa/site-home.webp",
     "caption": "Home",
     "captionAr": "الرئيسية",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/samawa/site-contact.webp",
     "caption": "Contact",
     "captionAr": "تواصل",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/samawa/site-docs.webp",
     "caption": "Documentation",
     "captionAr": "التوثيق",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/samawa/site-features.webp",
     "caption": "Features",
     "captionAr": "المزايا",
     "w": 1600,
     "h": 1000
    },
    {
     "src": "/projects/samawa/site-pricing.webp",
     "caption": "Pricing",
     "captionAr": "التسعير",
     "w": 1600,
     "h": 1000
    }
   ]
  }
 ]
};
