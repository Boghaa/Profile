export type ArchitectureNode = string;
export type ArchitectureDiagram = {
  title?: string;
  /** Each layer is a row (top-to-bottom). Multiple nodes in a row branch horizontally. */
  layers: ArchitectureNode[][];
  caption?: string;
};

export type CaseSection = {
  title: string;
  body?: string;
  list?: string[];
};

export type Project = {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  titleAr?: string;
  subtitleAr?: string;
  summaryAr?: string;
  category: string;
  categories: string[];
  role: string[];
  domain: string;
  platform: string;
  cover?: string;
  gallery: string[];
  summary: string;
  sections: CaseSection[];
  architecture: ArchitectureDiagram[];
  techStack: string[];
  takeaways: string[];
  /** Evidence-qualified maturity label. */
  status: ProjectStatus;
  /** Work-page filter labels (multiple allowed). */
  labels: WorkLabel[];
};

export type ProjectStatus = "production" | "integrated" | "tested" | "prototype" | "active" | "rnd";
export const workLabels = [
  "Enterprise & ERP",
  "SaaS",
  "Full Stack",
  "AI & Automation",
  "Real-Time",
  "Mobile & Desktop",
  "Infrastructure",
  "Business Systems",
  "UI/UX Prototypes",
] as const;
export type WorkLabel = (typeof workLabels)[number];

export const projects: Project[] = [
  {
    slug: "sama",
    status: "active",
    labels: ["Enterprise & ERP", "Full Stack", "AI & Automation", "Mobile & Desktop"],
    number: "01",
    title: "Sama Al Rawsha",
    subtitle: "Travel Platform · Smart Planning & Supplier Integration Architecture",
    titleAr: "سما الروشة",
    subtitleAr: "منصة سفر · معمارية تخطيط ذكي وتكامل موردين",
    summaryAr: "منصة رقمية للسفر والسياحة مبنية حول Backend مركزي على Odoo 18 ومعمارية REST API تخدم تجارب الويب والموبايل — منظّمة عبر مجالات المحتوى والتجارة والتخصيص وتحليلات النمو وتكامل الموردين.",
    category: "Travel",
    categories: ["Travel", "Business Operations"],
    role: ["Backend Architecture", "API Design", "Domain Modeling", "Integration Design"],
    domain: "Travel & Tourism",
    platform: "Odoo 18 · REST API · React & Mobile clients",
    cover: "/projects/sama/Capture.PNG",
    gallery: ["/projects/sama/Capture.PNG", "/projects/sama/2.PNG", "/projects/sama/3e.PNG"],
    summary:
      "A digital travel and tourism platform built around a centralized Odoo 18 backend and REST API architecture serving both web and mobile experiences — organized across content, commerce, personalization, growth analytics and supplier integration domains.",
    sections: [
      {
        title: "Overview",
        body:
          "Sama Al Rawsha is not a simple CRUD application. The backend is organized as several business domains that together power a public travel platform and its mobile companion.",
      },
      {
        title: "Travel Content Domain",
        list: ["Destinations", "Areas", "Hotels", "Activities", "Videos"],
      },
      {
        title: "Travel Commerce Domain",
        list: [
          "Packages",
          "Daily plans",
          "Alternative hotels",
          "Activities",
          "Features & upgrades",
          "Pricing",
        ],
      },
      {
        title: "Personalization",
        body:
          "Smart planning composes recommendations from preferences and travel context. The recommendation architecture is designed as a composable rule layer above the content and commerce domains.",
      },
      {
        title: "Growth & Analytics",
        list: [
          "Event tracking",
          "Package views",
          "Hotel views",
          "Video views",
          "WhatsApp conversion tracking",
        ],
      },
      {
        title: "Supplier Integration Abstraction",
        body:
          "External inventory is unified behind a supplier integration layer. Hotel and room mapping, availability, pricing and scheduled sync are expressed as a common connector interface, with eBooking as the first concrete adapter and room to plug in future suppliers.",
      },
      {
        title: "Engineering Decisions",
        list: [
          "Domains modeled as separate, composable modules rather than one monolithic feature set",
          "REST API as the only integration point for web and mobile",
          "Supplier operations abstracted through a connector interface",
          "Analytics events treated as first-class business signals",
        ],
      },
    ],
    architecture: [
      {
        title: "Platform Topology",
        layers: [
          ["Web Frontend", "Mobile App"],
          ["REST API Layer"],
          ["Odoo 18 Backend"],
          ["Content", "Commerce", "Analytics"],
          ["Supplier Integration Layer"],
          ["eBooking", "Supplier B", "Supplier C (future)"],
        ],
      },
    ],
    techStack: [
      "Python",
      "Odoo 18",
      "PostgreSQL",
      "REST API",
      "JWT",
      "Nginx",
      "Linux",
      "React / Mobile clients",
    ],
    takeaways: [
      "Domain-oriented backend structure keeps travel content, commerce, personalization and integrations independently evolvable.",
      "A supplier abstraction turns inventory partners into pluggable adapters instead of one-off integrations.",
      "Event-based analytics make WhatsApp conversion visible as part of the product loop.",
    ],
  },
  {
    slug: "braces",
    status: "integrated",
    labels: ["Real-Time", "SaaS", "Full Stack", "AI & Automation"],
    number: "02",
    title: "Braces",
    subtitle: "Multi-Tenant Real-Time Collaboration Platform",
    titleAr: "Braces",
    subtitleAr: "منصة تعاون Multi-Tenant في الوقت الحقيقي",
    category: "Real-Time",
    categories: ["Real-Time", "SaaS"],
    role: [
      "Backend Architecture",
      "Authentication Design",
      "Real-Time Systems",
      "LiveKit Integration",
    ],
    domain: "Team communication",
    platform: "Odoo REST platform · LiveKit · Multi-tenant direction",
    cover: "/projects/braces/34.PNG",
    gallery: ["/projects/braces/34.PNG", "/projects/braces/Capture.PNG", "/projects/braces/C2apture.PNG"],
    summary:
      "An architecture-led real-time collaboration platform: identity, messaging and meeting metadata live in an Odoo REST backend, while LiveKit is delegated the responsibility of transporting audio and video media.",
    sections: [
      {
        title: "Overview",
        body:
          "Braces is engineered around a clear separation between the business backend and the media plane. The Odoo platform owns identity, permissions, messaging and meeting metadata; LiveKit owns the media transport.",
      },
      {
        title: "Authentication Model",
        list: [
          "JWT signup and login",
          "Token lifecycle management",
          "Role-based access",
          "User approval",
          "Online / Away / Offline presence",
        ],
      },
      {
        title: "Real-Time Messaging",
        list: [
          "Projects & direct messages",
          "Text, emoji, images, GIFs",
          "Voice messages",
          "Read receipts",
          "Typing indicator",
        ],
      },
      {
        title: "Meeting Workflow",
        list: [
          "Meeting creation",
          "Join requests & host approval",
          "Membership, mute, camera, deafen state",
          "Meeting chat",
          "Leave / End meeting",
          "LiveKit token generation",
          "Audio & video conferencing",
        ],
      },
      {
        title: "Why LiveKit Handles Media",
        body:
          "Business logic and media transport have different failure modes and scaling profiles. Odoo remains the source of truth for identity, membership and permissions; LiveKit is issued short-lived tokens per meeting and handles participants, audio and video.",
      },
      {
        title: "Multi-Tenant Direction",
        body:
          "The platform is evolving toward multi-database SaaS with tenant-aware database access, so tenants share nothing at the data layer.",
      },
    ],
    architecture: [
      {
        title: "System Architecture",
        layers: [
          ["Frontend Applications"],
          ["Nginx"],
          ["Odoo REST API Platform"],
          ["Auth", "Chat", "Meetings"],
          ["Tenant Context", "LiveKit"],
          ["Tenant Database"],
        ],
      },
    ],
    techStack: ["Python", "Odoo", "PostgreSQL", "JWT", "LiveKit", "WebSockets", "Nginx", "Linux"],
    takeaways: [
      "Separate business backend from media transport for a cleaner failure and scaling story.",
      "Meeting membership and permissions belong in the business backend, not the media SDK.",
      "Design toward multi-database tenancy from the start — retrofitting is costly.",
    ],
  },
  {
    slug: "hr-platform",
    status: "active",
    labels: ["Enterprise & ERP", "Mobile & Desktop", "Business Systems"],
    number: "03",
    title: "Mobile Workforce & Geo-Fenced Attendance",
    subtitle: "HR Platform · Attendance Security · Payroll Flow",
    titleAr: "قوى عاملة متنقلة وحضور Geo-Fenced",
    subtitleAr: "منصة موارد بشرية · أمان الحضور · تدفق الرواتب",
    category: "Business Operations",
    categories: ["Business Operations", "SaaS"],
    role: [
      "Backend Architecture",
      "Attendance Security",
      "Authorization",
      "Domain Modeling",
    ],
    domain: "HR & Workforce",
    platform: "Odoo backend · Mobile client · Socket events",
    cover: "/projects/hr/Capture.PNG",
    gallery: [
      "/projects/hr/Capture.PNG",
      "/projects/hr/Capture1.PNG",
      "/projects/hr/3.PNG",
      "/projects/hr/4.PNG",
    ],
    summary:
      "An HR backend for admin, department managers and employees, combining geo-fenced attendance, device and biometric policy, shift architecture and payroll into a single coherent domain.",
    sections: [
      {
        title: "Roles & Access Model",
        list: ["Admin / HR", "Department Managers", "Employees"],
      },
      {
        title: "Attendance Security Architecture",
        list: [
          "JWT authentication",
          "Mobile device management",
          "Face template architecture",
          "Biometric security policies",
          "Face match & liveness",
          "GPS accuracy",
          "Root / jailbreak policy concepts",
        ],
      },
      {
        title: "Geo-Fence Workflow",
        body:
          "Each check-in passes through device verification, biometric verification, GPS resolution and geo-fence validation before it becomes a raw attendance event. Approved events flow directly; ambiguous ones move to correction review.",
      },
      {
        title: "Shift Architecture",
        list: [
          "Shifts",
          "Late grace periods",
          "Early leave rules",
          "Deduction rules",
          "Leave management",
        ],
      },
      {
        title: "Payroll Flow",
        body:
          "Salary profiles, payroll cycles and payroll lines aggregate approved attendance, leaves and deductions. Payroll integration is a work in progress and is described honestly as an evolving surface, not a completed feature.",
      },
      {
        title: "Real-Time Events",
        body:
          "Socket events push attendance state changes to relevant dashboards for near-real-time visibility.",
      },
    ],
    architecture: [
      {
        title: "Attendance Flow",
        layers: [
          ["Mobile App"],
          ["Device / Biometric Verification"],
          ["GPS Location"],
          ["Geo-Fence Validation"],
          ["Raw Attendance Event"],
          ["Approved", "Pending Review"],
          ["hr.attendance"],
          ["Shifts", "Leaves", "Deductions"],
          ["Payroll"],
        ],
      },
    ],
    techStack: ["Python", "Odoo", "PostgreSQL", "JWT", "WebSockets", "Mobile SDK", "Linux"],
    takeaways: [
      "Attendance security is a chain — one weak link (device, biometric, GPS, geofence) invalidates the whole event.",
      "Corrections deserve their own workflow, not silent overrides.",
      "Payroll should be treated as an evolving surface with explicit integration boundaries.",
    ],
  },
  {
    slug: "healthcare-saas",
    status: "tested",
    labels: ["SaaS", "Enterprise & ERP", "Infrastructure"],
    number: "04",
    title: "Healthcare Multi-Tenant SaaS",
    subtitle: "Multi-Database Clinic Platform · Tenant-Aware API Architecture",
    titleAr: "منصة رعاية صحية Multi-Tenant SaaS",
    subtitleAr: "منصة عيادات متعددة قواعد البيانات · معمارية API مرتبطة بالمستأجر",
    category: "Healthcare",
    categories: ["Healthcare", "SaaS"],
    role: [
      "Backend Architecture",
      "Multi-Tenant Design",
      "Authentication Architecture",
      "SaaS Control Plane",
    ],
    domain: "Healthcare",
    platform: "Odoo 18 Enterprise · Multi-Database SaaS",
    gallery: [],
    summary:
      "A clinic platform evolving into a multi-database SaaS: authentication identity and tenant data context are treated as separate concerns, enforced by a token-bound Odoo environment resolved per request.",
    sections: [
      {
        title: "From Clinic System to SaaS Platform",
        body:
          "The platform started as a clinic operations system and is being turned into a true multi-tenant SaaS where each clinic lives in its own database.",
      },
      {
        title: "The Multi-Database Challenge",
        body:
          "In a naive setup, authentication can succeed while the HTTP request environment is still connected to the public database instead of the tenant database. That mismatch is a data isolation risk, not a bug.",
      },
      {
        title: "Authentication vs Data Context",
        body:
          "Authentication identity and tenant data context are separate concerns. A valid JWT does not automatically mean that request.env is connected to the correct tenant database.",
      },
      {
        title: "Token-Bound Environment",
        body:
          "After JWT verification, the trusted tenant database is resolved from the token and the Odoo environment is rebuilt against that database before any domain code runs. Tenant boundaries are enforced at the data access level, not by convention.",
      },
      {
        title: "Transaction Boundaries",
        body:
          "Write operations on independent cursors require explicit transaction management: open tenant cursor → execute → commit on success, rollback on failure, close cursor.",
      },
      {
        title: "SaaS Control Plane",
        list: [
          "Plans & plan features",
          "Add-ons",
          "Tenants",
          "Subscriptions & subscription requests",
          "Change requests",
          "Provision jobs",
          "Token scopes (saas_admin, tenant_access)",
        ],
      },
      {
        title: "Business Domains",
        list: [
          "Patients · Doctors · Specialists",
          "Services · Booking packages · Session generation",
          "Availability · Medical devices",
          "Billing · Invoices · Payments · Cashboxes · Credit notes · Wallet",
          "Ratings · Accounting integrations",
        ],
      },
      {
        title: "Platform Evolution",
        body:
          "Not every provisioning step is fully automated yet. The foundation — token-bound environment, tenant isolation, control plane models — is in place; automation and self-service continue to evolve.",
      },
    ],
    architecture: [
      {
        title: "Token-Bound Environment",
        layers: [
          ["Frontend / Mobile"],
          ["Nginx"],
          ["Public API Instance"],
          ["JWT Authentication"],
          ["Trusted Tenant DB Resolution"],
          ["Token-Bound Odoo Environment"],
          ["Tenant A", "Tenant B"],
        ],
      },
      {
        title: "Transaction Model",
        layers: [
          ["Open Tenant Cursor"],
          ["Execute Operation"],
          ["Success", "Failure"],
          ["Commit", "Rollback"],
          ["Close Cursor"],
        ],
      },
    ],
    techStack: [
      "Python",
      "Odoo 18 Enterprise",
      "PostgreSQL (multi-database)",
      "JWT",
      "REST API",
      "Nginx",
      "Linux",
    ],
    takeaways: [
      "Authentication is not authorization; authorization is not tenant context.",
      "Tenant boundaries must be enforced at the data-access layer, not by application convention.",
      "A control plane (plans, subscriptions, provisioning) is a first-class part of any real SaaS.",
    ],
  },
  {
    slug: "rayan-pos",
    status: "integrated",
    labels: ["Business Systems", "Enterprise & ERP"],
    number: "05",
    title: "Rayan POS",
    subtitle: "Multi-Warehouse Retail & Financial Operations Platform",
    titleAr: "Rayan POS",
    subtitleAr: "منصة تجزئة متعددة المخازن وعمليات مالية",
    category: "Business Operations",
    categories: ["Business Operations"],
    role: [
      "Backend Architecture",
      "Domain Modeling",
      "Authorization",
      "API Design",
    ],
    domain: "Retail & POS",
    platform: "Odoo backend · Custom POS · WhatsApp / OTP",
    cover: "/projects/pos/2.PNG",
    gallery: [
      "/projects/pos/2.PNG",
      "/projects/pos/3.PNG",
      "/projects/pos/4.PNG",
      "/projects/pos/Capture.PNG",
    ],
    summary:
      "A retail platform covering multi-warehouse inventory, product variants and units, cashbox and financial operations, all served by a consistent JSON API with JWT and OTP authentication.",
    sections: [
      {
        title: "Domain Architecture",
        list: [
          "Sales · Purchasing",
          "Warehouses · Inventory · Stock balances",
          "Product variants · Attributes · Barcodes",
          "Separate purchase and sales units with conversion rates",
          "Stock transfers with validation",
        ],
      },
      {
        title: "Multi-Warehouse Flow",
        body:
          "Stock increases from purchases and decreases from sales are attributed to specific warehouses. Transfers move stock between warehouses under explicit validation rules and audit trails.",
      },
      {
        title: "Authorization",
        list: [
          "Admin and Cashier roles",
          "Warehouse visibility",
          "Cashbox visibility",
        ],
      },
      {
        title: "Cashbox Architecture",
        list: [
          "Receipts · Payments",
          "Revenue · Expenses",
          "Employee & supplier transactions",
          "Cashbox transfers",
        ],
      },
      {
        title: "Authentication",
        list: [
          "JWT with token validation, expiration and revocation",
          "OTP via WhatsApp",
          "Rate limiting concepts · message logs",
        ],
      },
      {
        title: "API Design",
        list: [
          "Pagination · filtering · search · sorting",
          "Standard JSON responses",
          "Validation rules",
          "Sequences · audit information · soft-delete behavior",
        ],
      },
    ],
    architecture: [
      {
        title: "Retail Platform Topology",
        layers: [
          ["POS Clients", "Admin UI"],
          ["REST API (JWT / OTP)"],
          ["Sales", "Purchasing", "Inventory", "Cashboxes"],
          ["PostgreSQL · Audit & Sequences"],
        ],
      },
    ],
    techStack: ["Python", "Odoo", "PostgreSQL", "JWT", "WhatsApp API", "Nginx", "Linux"],
    takeaways: [
      "Purchase and sales units belong to different mental models — model them separately.",
      "Cashbox visibility is authorization, not UI polish.",
      "Uniform JSON responses reduce coupling between backend and clients.",
    ],
  },
  {
    slug: "driver-platform",
    status: "integrated",
    labels: ["Business Systems", "Full Stack"],
    number: "06",
    title: "Dynamic B2B Service Workflow",
    subtitle: "Driver & Financial Operations Platform for Travel Companies",
    titleAr: "سير عمل خدمات B2B ديناميكي",
    subtitleAr: "منصة سائقين وعمليات مالية لشركات السفر",
    category: "Business Operations",
    categories: ["Business Operations"],
    role: [
      "Backend Architecture",
      "Dynamic Model Design",
      "Authorization",
      "Accounting Integration",
    ],
    domain: "Travel B2B services",
    platform: "Odoo backend · Accounting · WhatsApp / OTP",
    cover: "/projects/driver/Capture.PNG",
    gallery: [
      "/projects/driver/Capture.PNG",
      "/projects/driver/2.PNG",
      "/projects/driver/3.PNG",
      "/projects/driver/4.PNG",
    ],
    summary:
      "A B2B services platform where each service defines its own dynamic requirements — text, number, date, selection, files — with company-specific pricing, a full request lifecycle and integrated B2B/B2C accounting.",
    sections: [
      {
        title: "Dynamic Service Model",
        body:
          "Each service is defined by a dynamic set of requirements (text, number, date, selection, files/images) and validation rules (required vs optional). New service types are configuration, not code.",
      },
      {
        title: "Company-Specific Pricing",
        list: [
          "Fixed pricing",
          "Company-specific pricing overrides",
          "Price calculation, paid amount, residual, payment states",
        ],
      },
      {
        title: "Request Workflow",
        list: [
          "Passenger information · passport data",
          "States: New · Received · In Progress · Draft · Rejected · Deleted · Issued · Delivered",
        ],
      },
      {
        title: "B2B and B2C Accounting Context",
        list: [
          "B2B and B2C accounting customers",
          "Cashboxes · cash movements",
          "Receipts · payments · expenses · revenue · transfers",
          "Journal entries · Odoo accounting entries",
          "Invoices · payments",
        ],
      },
      {
        title: "Authentication & Communication",
        list: ["JWT authentication", "OTP · WhatsApp messaging", "Role boundaries"],
      },
      {
        title: "Authorization Challenges",
        body:
          "Travel company users can only see their own requests, prices and financials. Admins see the whole picture. This boundary is enforced at the query layer, not the presentation layer.",
      },
    ],
    architecture: [
      {
        title: "Request Lifecycle",
        layers: [
          ["Travel Company", "Admin"],
          ["REST API · JWT · OTP"],
          ["Dynamic Service Definitions"],
          ["Request States"],
          ["Cashbox", "Invoices", "Journal Entries"],
        ],
      },
    ],
    techStack: ["Python", "Odoo", "PostgreSQL", "JWT", "WhatsApp API", "Nginx", "Linux"],
    takeaways: [
      "Dynamic requirement schemas turn one service model into many product configurations.",
      "Financial context (B2B vs B2C) must be modeled explicitly.",
      "Authorization on shared-multitenant data has to live at the query layer.",
    ],
  },
  {
    slug: "edn",
    status: "integrated",
    labels: ["Full Stack", "Business Systems"],
    number: "07",
    title: "EDN Real Estate Platform",
    subtitle: "Headless Content & Business Platform Integration",
    titleAr: "منصة EDN العقارية",
    subtitleAr: "تكامل منصة محتوى وأعمال Headless",
    category: "Business Operations",
    categories: ["Business Operations"],
    role: [
      "Backend Architecture",
      "Headless Integration",
      "Forms & Automation",
    ],
    domain: "Real estate",
    platform: "Odoo backend · Public frontend",
    cover: "/projects/edn/Capture.PNG",
    gallery: [
      "/projects/edn/Capture.PNG",
      "/projects/edn/1.PNG",
      "/projects/edn/3.PNG",
      "/projects/edn/4.PNG",
    ],
    summary:
      "A public real estate experience powered by a headless Odoo backend: content, projects, banners and forms are managed and automated in the backend while the public frontend renders a fast, multilingual site.",
    sections: [
      {
        title: "Headless Architecture",
        body:
          "The public frontend is decoupled from backend business and content management. The frontend consumes structured data via APIs; the backend owns editorial workflow, forms and automation.",
      },
      {
        title: "Content Flow",
        list: [
          "Dynamic content management",
          "Projects · banners",
          "Multi-language public experience",
          "Backend-controlled content",
        ],
      },
      {
        title: "Forms & Automation",
        list: ["Forms", "Automated emails", "Lead capture into backend workflows"],
      },
      {
        title: "Frontend Integration",
        body:
          "Content shapes are contract-first so the public frontend and marketing teams can iterate independently from backend release cycles.",
      },
    ],
    architecture: [
      {
        title: "Content & Business Platform",
        layers: [
          ["Public Website"],
          ["Frontend Experience"],
          ["Backend APIs / Integration"],
          ["Odoo Backend"],
          ["Content", "Projects", "Forms"],
          ["Automated Communication"],
        ],
      },
    ],
    techStack: ["Python", "Odoo", "PostgreSQL", "REST API", "Nginx", "Linux"],
    takeaways: [
      "Public sites are best served by a headless backend when editorial workflow matters.",
      "Contract-first content shapes let frontend and backend release on different clocks.",
      "Automation lives with the domain model, not the presentation layer.",
    ],
  },
  {
    slug: "awaid",
    number: "08",
    status: "tested",
    labels: ["Enterprise & ERP", "Business Systems", "Infrastructure"],
    title: "Awaid Al-Raqiya",
    subtitle: "Enterprise Auction & Operations · Odoo 18 Enterprise",
    titleAr: "عوائد الراقية",
    subtitleAr: "منصة مزادات وعمليات مؤسسية · Odoo 18 Enterprise",
    summaryAr:
      "مركبات تمر عبر مزاد وسحب وساحة وعربون وترسية وفوترة وإفراج عبر عدة شركات. ركّز عملي على حماية ملكية البيانات وحقيقة الدفع المحاسبية وصلاحيات الأدوار عبر انتقالات تشغيلية مترابطة.",
    category: "Enterprise & ERP",
    categories: ["Business Operations"],
    role: ["ERP & Backend Engineering", "API contracts", "Runtime QA"],
    domain: "Vehicle auctions · Saudi Arabia (remote)",
    platform: "Odoo 18 Enterprise · Odoo.sh · JWT/REST · Odoo Bus",
    gallery: [],
    summary:
      "Vehicles pass through interconnected auction, towing, yard, deposit, award, invoicing and release workflows across companies. The work focused on preserving data ownership, payment truth and role permissions when many operational transitions depend on each other. Aug–Nov 2026, remote.",
    sections: [
      {
        title: "Challenge",
        body: "Many operational states depend on each other. A shortcut in one transition — marking an invoice paid, loosening a deposit guard — silently corrupts the others.",
      },
      {
        title: "Diagnosis → decision",
        list: [
          "Audited source, method resolution order and runtime behaviour before patching",
          "account.move payment_state is the accounting source of truth — invoices are never marked paid manually",
          "Deposits are bidder + auction specific; mislinked deposits are fixed at the data, not by weakening the guard",
          "Company data ownership and menu visibility treated as separate concerns",
        ],
      },
      {
        title: "Implementation",
        list: [
          "Narrow guards and explicit API contracts",
          "JWT session rotation and replay protection confirmed",
          "Deposit-proof approval with real accounting payment and VAT handling",
          "Notification de-duplication; award invoice visibility and gate-pass safety review",
        ],
      },
      {
        title: "Validation & what remains",
        body: "Staging runtime verification covered authentication, the deposit workflow and many guarded operations, using rollback-safe QA and staged patches. Some UI/live regression and accounting routing tasks were still open at individual checkpoints — this is not a claim of full project completion.",
      },
    ],
    architecture: [
      {
        title: "Guarded operational flow",
        layers: [
          ["Bidder / Staff clients"],
          ["JWT REST API"],
          ["Auction", "Towing", "Yard"],
          ["Deposit guard (bidder + auction)"],
          ["Award → Invoice (account.move)"],
          ["Gate pass / Release"],
        ],
      },
    ],
    techStack: ["Odoo 18 Enterprise", "Python", "PostgreSQL", "Odoo.sh", "JWT", "REST", "Odoo Bus"],
    takeaways: [
      "Let the accounting engine own payment truth.",
      "Never weaken a guard to repair bad data.",
      "Rollback-safe QA makes staged patches reviewable.",
    ],
  },
  {
    slug: "suits",
    number: "09",
    status: "tested",
    labels: ["Business Systems", "Enterprise & ERP", "Full Stack", "UI/UX Prototypes"],
    title: "Suits",
    subtitle: "Retail & Rental Management · Odoo 18 + React",
    titleAr: "Suits",
    subtitleAr: "إدارة البيع والتأجير · Odoo 18 وReact",
    summaryAr:
      "نظام بيع وتأجير يتعامل مع حجوزات متزامنة وتسليم عبر الورديات وعكس العمليات المالية ومنع انتحال الموظف أو الخزينة من الواجهة. لقطات الواجهة من نموذج تجريبي ببيانات افتراضية ومنفصلة عن العمل الخلفي الموثّق.",
    category: "Business Systems",
    categories: ["Business Operations"],
    role: ["Backend Engineering", "API security", "Frontend integration"],
    domain: "Retail & rentals",
    platform: "Odoo 18 · Python · PostgreSQL · REST/JWT · React",
    cover: "/projects/suits/home.webp",
    gallery: [],
    summary:
      "A retail and rental system dealing with concurrent reservations, handovers across shifts, financial reversals and frontend spoofing of employee or cashbox. The UI screens below come from an interactive prototype with sample data and are kept separate from the verified backend work.",
    sections: [
      {
        title: "Challenge",
        list: [
          "Overlapping rentals and delivery timing",
          "Handovers across shifts by different staff",
          "Financial reversals with correct balances",
          "Frontend could claim any employee or cashbox",
        ],
      },
      {
        title: "Decisions",
        list: [
          "The authenticated JWT actor and cashier ownership are enforced server-side",
          "Sales attribution is separated from actor authority",
          "Cross-shift deliver/receive is allowed while tracking the real actor",
          "Local inputs interpreted as Asia/Baghdad before UTC storage",
          "Reversal balances computed from original and reversing moves",
        ],
      },
      {
        title: "Validation",
        body: "Timezone conversion, physical current-rental selection and other runtime checks were recorded. Prototype screens are UI evidence only.",
      },
    ],
    architecture: [
      {
        title: "Actor-safe POS & rentals",
        layers: [["React POS / back office"], ["JWT REST API"], ["Actor + cashbox ownership check"], ["Rentals", "Sales", "Cashboxes"], ["Accounting moves & reversals"]],
      },
    ],
    techStack: ["Odoo 18", "Python", "PostgreSQL", "REST", "JWT", "React"],
    takeaways: [
      "Authority comes from the token, never from a form field.",
      "Store UTC, but interpret input in the business's timezone.",
    ],
  },
  {
    slug: "yar",
    number: "10",
    status: "prototype",
    labels: ["UI/UX Prototypes", "Full Stack", "Business Systems"],
    title: "YAR",
    subtitle: "Travel Booking Platform · Frontend Prototype, Planned Backend",
    titleAr: "YAR",
    subtitleAr: "منصة حجوزات سفر · نموذج واجهة مع Backend مخطط",
    summaryAr:
      "واجهة حجوزات سفر للفنادق والسيارات والجولات وأرصدة الموردين والتسعير، مع فصل واضح بين دور المدير ودور موظف الحجز. تعمل حاليًا ببيانات محلية تجريبية؛ الـ Backend والتكاملات قيد التخطيط والتحقق.",
    category: "UI/UX Prototypes",
    categories: ["Travel"],
    role: ["Product UI", "Workflow design", "Backend planning"],
    domain: "Travel booking",
    platform: "React / TanStack · planned Odoo 18 / PostgreSQL / REST / JWT",
    cover: "/projects/yar/admin-dashboard.webp",
    gallery: [],
    summary:
      "A travel booking interface for hotels, cars, tours, packages, supplier balances and pricing, with distinct Admin and Booking Employee journeys. Pricing must keep IQD customer prices and USD supplier costs consistent through exchange-rate snapshots. It currently runs on local mock data; backend, supplier and payment integrations still need implementation and verification.",
    sections: [
      { title: "Challenge", body: "Currency consistency and explicit payment and issuance controls across customer and supplier sides." },
      { title: "Role journeys", list: ["Admin: dashboard, providers, pricing, CMS, staff, reports", "Booking Employee: own bookings, inbox and supplier credit only"] },
      { title: "Status", body: "Frontend demo with local storage. No live supplier or payment gateway is claimed; role separation shown here is UI evidence, not validated production RBAC." },
    ],
    architecture: [
      { title: "Planned architecture", layers: [["Admin UI", "Booking Employee UI"], ["REST / JWT (planned)"], ["Odoo 18 domain (planned)"], ["Supplier adapter (PartoCRS direction)"], ["Exchange-rate snapshots"]] },
    ],
    techStack: ["React", "TanStack", "TypeScript", "Odoo 18 (planned)", "PostgreSQL (planned)"],
    takeaways: ["Snapshot exchange rates at booking time, never recompute history."],
  },
  {
    slug: "aman",
    number: "11",
    status: "prototype",
    labels: ["UI/UX Prototypes", "Enterprise & ERP", "Business Systems"],
    title: "Aman",
    subtitle: "Food Manufacturing & Multi-Branch Operations · Interactive Demo",
    titleAr: "أمان",
    subtitleAr: "تصنيع غذائي وعمليات متعددة الفروع · عرض تفاعلي",
    summaryAr:
      "واجهة أعمال عربية متكاملة لأوامر الإنتاج ومراقبة الجودة وتحويلات المخزون والمشتريات والفروع ونقاط البيع والمالية والخزينة والموارد البشرية والموافقات، مع تنقل حسب الدور وتجربة RTL متسقة. نموذج تفاعلي وليس ERP إنتاجيًا.",
    category: "UI/UX Prototypes",
    categories: ["Business Operations"],
    role: ["Product UI", "Workflow design", "RTL UX"],
    domain: "Food manufacturing & retail",
    platform: "React · local demo accounts · Arabic RTL",
    cover: "/projects/aman/home.webp",
    gallery: [],
    summary:
      "An integrated Arabic business interface covering production orders, quality control, inventory transfers, purchases, branch operations, retail POS, sales, finance, treasury, HR and approvals. The challenge was presenting connected manufacturing and business workflows with role-aware navigation and a consistent RTL experience. It is an interactive demo with client-side workflows — not evidence of a production ERP backend or real accounting enforcement.",
    sections: [
      { title: "Connected modules", list: ["Production orders → quality → inventory", "Branch transfers and purchasing", "Retail POS and sales", "Finance, treasury and approvals"] },
      { title: "Status", body: "Local demo accounts and client-side state. Figures on screen are sample data." },
    ],
    architecture: [{ title: "Module map", layers: [["Role-aware navigation"], ["Production", "Quality", "Inventory"], ["Branches", "POS", "Sales"], ["Finance", "Treasury", "HR"]] }],
    techStack: ["React", "TypeScript", "RTL"],
    takeaways: ["Role-aware navigation keeps a wide ERP surface usable."],
  },
  {
    slug: "dr-saif",
    number: "12",
    status: "prototype",
    labels: ["UI/UX Prototypes", "Business Systems"],
    title: "Dr. Saif Clinic Suite",
    subtitle: "Clinic Management · Frontend Prototype",
    titleAr: "منظومة عيادة د. سيف",
    subtitleAr: "إدارة عيادة · نموذج واجهة",
    summaryAr:
      "نموذج واجهة لإدارة عيادة يشمل العملاء والملف الطبي والحجوزات والمالية والموارد البشرية ومشتريات ومرتجعات الموردين والسندات، مع RTL ووضعين فاتح وداكن. واجهة فقط بلا Backend أو قاعدة بيانات إنتاجية.",
    category: "UI/UX Prototypes",
    categories: ["Healthcare"],
    role: ["Product UI", "Cross-module workflow", "Arabic UX"],
    domain: "Healthcare clinic",
    platform: "React · local mock/shared state · RTL · light/dark",
    cover: "/projects/dr-saif/home.webp",
    gallery: [],
    summary:
      "A clinic management prototype covering clients, medical file, bookings, finance, HR, supplier purchases, returns and vouchers. The challenge was cohesive cross-module workflows and a natural Arabic UX. Frontend-only — no production backend or database. The WhatsApp screen is a mock.",
    sections: [
      { title: "Workflows", list: ["Appointments and calendar", "Doctor portal", "Finance, cashboxes, receipts, vouchers", "Suppliers, purchases and returns", "Payroll and reports"] },
      { title: "Status", body: "Frontend prototype with shared local state. Not conflated with Wajan or Aredo." },
    ],
    architecture: [{ title: "Shared-state prototype", layers: [["Reception", "Doctor portal"], ["Shared client state"], ["Finance", "Procurement", "HR"]] }],
    techStack: ["React", "TypeScript", "RTL"],
    takeaways: ["Prototype the cross-module journey before building the backend."],
  },
  {
    slug: "aredo",
    number: "13",
    status: "prototype",
    labels: ["UI/UX Prototypes", "Business Systems"],
    title: "Aredo Medical",
    subtitle: "Patient, Reception & Operations · Arabic RTL Web App",
    titleAr: "أريدو الطبي",
    subtitleAr: "المرضى والاستقبال والتشغيل · تطبيق ويب عربي",
    summaryAr:
      "تطبيق ويب عربي لتدفقات المرضى والاستقبال والمواعيد والمخزون والمالية والموردين والموارد البشرية ولوحات المتابعة. تكامل الـ Backend الفعلي ما زال بحاجة للتحقق؛ اللقطات من عرض محلي.",
    category: "UI/UX Prototypes",
    categories: ["Healthcare"],
    role: ["Product UI", "Workflow design"],
    domain: "Medical operations",
    platform: "Arabic RTL web app · backend integration to be verified",
    cover: "/projects/aredo/dashboard.webp",
    gallery: [],
    summary:
      "An Arabic RTL web application for patient and reception workflows, appointments, inventory, finance, suppliers, HR and dashboards. Actual backend integration is still to be verified; screens come from a local demo.",
    sections: [
      { title: "Coverage", list: ["Reception and patients", "Appointments and calendar", "Services and providers", "Inventory, invoices, cashboxes", "Suppliers and salaries"] },
    ],
    architecture: [{ title: "Operational surface", layers: [["Reception"], ["Patients", "Appointments"], ["Billing", "Inventory", "HR"]] }],
    techStack: ["React", "TypeScript", "RTL"],
    takeaways: ["Reception flow drives the information architecture."],
  },
  {
    slug: "samawa",
    number: "14",
    status: "prototype",
    labels: ["UI/UX Prototypes", "AI & Automation", "SaaS"],
    title: "SamaWA",
    subtitle: "Messaging Platform · Product Website & Frontend Demo",
    titleAr: "SamaWA",
    subtitleAr: "منصة مراسلة · موقع المنتج وعرض الواجهة",
    summaryAr:
      "واجهة منتج مراسلة لإدارة الجلسات والرسائل والقوالب وجهات الاتصال والحملات والإشعارات والـ Webhooks والتحليلات. عرض واجهة محلي منفصل عن عمل أتمتة واتساب الإنتاجي الموثّق؛ الأرقام المعروضة تسويقية/تجريبية.",
    category: "UI/UX Prototypes",
    categories: ["SaaS"],
    role: ["Product UI", "Operator experience"],
    domain: "Business messaging",
    platform: "React · local sample state",
    cover: "/projects/samawa/site-home.webp",
    gallery: [],
    summary:
      "A messaging product UI for managing sessions, messages, templates, contacts, campaigns, notifications, webhooks and analytics. It is a local frontend demonstration, separate from the documented WhatsApp automation engine work. Statistics shown on the website are sample marketing figures, not verified results.",
    sections: [
      { title: "Status", body: "Interactive local demo. It does not send real messages. Dashboard captures are pending clean re-capture." },
    ],
    architecture: [{ title: "Operator UI", layers: [["Sessions", "Messages"], ["Templates", "Campaigns", "Contacts"], ["Webhooks", "Analytics"]] }],
    techStack: ["React", "TypeScript"],
    takeaways: ["Design for the operator handling many sessions at once."],
  },
];

export const additionalSystems = [
  {
    title: "Aredo Salon ERP",
    kind: "ERP",
    summary:
      "Salon and beauty center ERP: bookings, employees, attendance, HR, rewards and penalties, cashboxes, accounting, invoices, customers, vendors, expenses, revenue, JWT, WhatsApp, OTP.",
    tags: ["ERP", "HR", "Accounting", "WhatsApp"],
  },
  {
    title: "HALA CRM",
    kind: "CRM",
    summary:
      "Dropshipping management and CRM: seller signup, onboarding, lead assignment, multi-role approval, inventory & purchase & HR & accounting integration, lead duplication detection and scoring, Shopify and EasyOrders integrations, WhatsApp communication.",
    tags: ["CRM", "Shopify", "Automation"],
  },
  {
    title: "Hotel Booking Platform",
    kind: "Booking",
    summary:
      "Hotels and rooms, booking lifecycle, financial settlement, OTP authentication, WhatsApp messaging, search tracking, cron jobs, automatic cancellations, reminder workflows, WebSocket updates, PDF financial reports.",
    tags: ["Booking", "Realtime", "OTP"],
  },
  {
    title: "Logistics Management Platform",
    kind: "Logistics",
    summary:
      "Users, trips, vehicle rentals, vehicles, suppliers, invoices, wallets, commissions, complaints, coupons, role-based dashboards, JWT APIs, React/Next.js frontend integration.",
    tags: ["Logistics", "JWT", "Next.js"],
  },
  {
    title: "WhatsApp Automation Engine",
    kind: "Infrastructure",
    summary:
      "OTP messages, reminders, confirmations, message logs, queue architecture, sender rotation, scheduled reports, bulk messaging flows, failure handling.",
    tags: ["WhatsApp", "Queues", "Reliability"],
  },
  {
    title: "B2B/B2C Tourism Platform",
    kind: "Tourism",
    summary:
      "Hotels, visa services, packages, travel agencies, customers, booking APIs, payments, confirmations, cancellations, external travel integrations, role-based workflows.",
    tags: ["Travel", "Integrations", "Role-based"],
  },
  {
    title: "Almaviva Visa Automation",
    kind: "Automation",
    summary:
      "Python + Selenium headless browser automation for visa portals, with environment configuration, logging, Task Scheduler, Windows scripts and documentation.",
    tags: ["Automation", "Python"],
  },
  {
    title: "Clinic Management Systems",
    kind: "Healthcare",
    summary:
      "Clinic operations, appointments, patients, billing and accounting integration.",
    tags: ["Healthcare", "Operations"],
  },
];