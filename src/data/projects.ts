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
};

export const projects: Project[] = [
  {
    slug: "alraqi-auction-platform",
    number: "01",
    title: "Alraqi — Vehicle Auction Operations Platform",
    subtitle: "End-to-End Auctions · Towing · Yard · Finance · Headless API",
    titleAr: "عوائد الراقية — منصة عمليات مزادات المركبات",
    subtitleAr: "مزادات متكاملة · سحب · إيواء · مالية · Headless API",
    summaryAr: "منصة Backend متكاملة فوق Odoo 18 Enterprise تربط دورة المركبة من السحب والإيواء والفحص والعقود وحتى المزاد والمزايدة والتأمين والمحاسبة والتسليم، مع REST APIs وJWT/RBAC وRealtime وCMS للواجهات الخارجية.",
    category: "Business Operations",
    categories: ["Business Operations"],
    role: [
      "Backend Architecture",
      "Odoo 18 Engineering",
      "REST API & Security",
      "Workflow & Integration Design",
    ],
    domain: "Vehicle auctions & operational workflows",
    platform: "Odoo 18 Enterprise · Odoo.sh · REST API · Web & Mobile clients",
    cover: "/projects/awaid/lot-details.jpeg",
    gallery: [
      "/projects/awaid/lot-details.jpeg",
      "/projects/awaid/auction-bidding.jpeg",
      "/projects/awaid/home.jpeg",
      "/projects/awaid/live-auctions.jpeg",
      "/projects/awaid/wishlist.jpeg",
      "/projects/awaid/odoo-apps.png",
      "/projects/awaid/permissions.png",
    ],
    summary:
      "An end-to-end vehicle auction operations platform built on Odoo 18 Enterprise: one backend connects towing, yard intake, inspection, contracts, auctions, bidding, deposits, accounting, gate passes, delivery, external users, CMS and realtime client experiences.",
    sections: [
      {
        title: "End-to-End Operational Backbone",
        body:
          "The platform models the full vehicle lifecycle instead of treating auctions as an isolated screen: towing and yard operations feed the same central vehicle records used by inspection, readiness, auction lots, finance, gate passes and final delivery.",
      },
      {
        title: "Auction, Bidding & Deposit Controls",
        list: [
          "Auction and lot lifecycle with business guards",
          "JWT-linked bidder identity and bid ownership",
          "Per-auction, per-bidder deposit eligibility",
          "Idempotent bid submission and minimum-increment validation",
          "Accounting-backed payment truth instead of frontend-only statuses",
        ],
      },
      {
        title: "Towing, Yard & Delivery",
        list: [
          "Towing portfolios, orders, supervisor and agent workflows",
          "Yard stays, inspection gates and pricing rules",
          "Yard billing and financial clearance",
          "Gate pass authorization tied to the winning lot and exact yard stay",
        ],
      },
      {
        title: "Headless REST Platform",
        list: [
          "Registration, login, refresh, logout and session revocation",
          "Auction catalog, bids, wishlist, deposits, account, pickup and gate-pass APIs",
          "Absolute media URLs with protected sensitive-media flows",
          "Stable bilingual response envelopes for Arabic and English clients",
        ],
      },
      {
        title: "Security & Multi-Company Architecture",
        body:
          "Authorization is enforced in backend services and ORM access boundaries through JWT sessions, RBAC, record-level ownership, company routing and targeted cross-company security bridges rather than frontend-only visibility rules.",
      },
      {
        title: "Realtime & Notifications",
        list: [
          "Odoo Bus / WebSocket channels for global, auction, lot and private-user events",
          "Realtime bid, award, deposit and auction lifecycle events",
          "Persistent notification inbox so important events survive offline periods",
        ],
      },
      {
        title: "Admin RBAC & CMS",
        list: [
          "External API-admin roles with permission-specific enforcement",
          "Home, About, How It Works and Help Center content management",
          "Publish workflows, history snapshots, media and structured help content",
        ],
      },
      {
        title: "Engineering Validation",
        body:
          "Changes are validated through source review, compile/XML checks, Odoo module upgrades, rollback-safe ORM tests, HTTP API tests and OpenAPI contract maintenance on Odoo.sh staging.",
      },
    ],
    architecture: [
      {
        title: "Platform Architecture",
        layers: [
          ["React / Web", "Mobile Clients"],
          ["REST API · JWT · RBAC"],
          ["Controllers · Serializers · Business Guards"],
          ["Auction", "Towing", "Yard", "Accounting"],
          ["Integration & Security Layer"],
          ["Odoo ORM · PostgreSQL"],
          ["Odoo Bus / WebSocket"],
        ],
        caption: "One operational source of truth across auctions, finance and vehicle movement.",
      },
    ],
    techStack: [
      "Python",
      "Odoo 18 Enterprise",
      "Odoo.sh",
      "PostgreSQL",
      "REST API",
      "JWT",
      "RBAC",
      "Odoo Bus / WebSocket",
      "OpenAPI",
      "Odoo Accounting",
    ],
    takeaways: [
      "The strongest business platforms share one operational source of truth across finance, logistics and customer-facing APIs.",
      "Payment proofs and UI states must never replace accounting as the source of financial truth.",
      "Odoo can serve as a secure headless platform when API boundaries, authorization and workflow guards are treated as first-class architecture.",
    ],
  },
  {
    slug: "sama",
    number: "02",
    title: "Sama Al Rawsha",
    subtitle: "Travel App · Behavioral Analytics · Personalization · Realtime Platform",
    titleAr: "سما الروشة",
    subtitleAr: "تطبيق سفر · تحليلات سلوكية · تخصيص · Realtime",
    summaryAr: "منصة سفر وتطبيق موبايل مبنيان حول Odoo 18 كـBackend مركزي، مع Tracking & Analytics وCustomer 360 وتوصيات مخصصة وCloudflare R2 وPush Notifications وRealtime وإدارة باقات كاملة عبر REST APIs.",
    category: "Travel",
    categories: ["Travel", "Business Operations"],
    role: ["Backend Architecture", "API Design", "Analytics", "Realtime & Media Architecture"],
    domain: "Travel & Tourism",
    platform: "Odoo 18 · REST API · React Dashboard · Flutter / Mobile clients",
    cover: "/projects/sama/Capture.PNG",
    gallery: [
      "/projects/sama/Capture.PNG",
      "/projects/sama/2.PNG",
      "/projects/sama/3e.PNG",
      "/projects/sama/app/home.jpeg",
      "/projects/sama/app/feed.jpeg",
      "/projects/sama/app/video.jpeg",
      "/projects/sama/app/profile.jpeg",
    ],
    summary:
      "A travel platform and mobile experience powered by an Odoo 18 backend, expanded with behavioral analytics, Customer 360, personalized recommendations, Cloudflare R2 media delivery, push notifications, realtime events and fully managed travel-package APIs.",
    sections: [
      {
        title: "Behavior Tracking & Analytics",
        list: [
          "Content impressions and opens",
          "Likes, saves and shares",
          "Video watch behavior and quick skips",
          "Notification delivered/opened/clicked events",
          "Dashboard-ready engagement metrics",
        ],
      },
      {
        title: "Customer 360 & User Journey",
        body:
          "Behavioral events are transformed into understandable user journeys for the administrative dashboard: recent interests, opened content, likes, saves, viewed videos and notification interactions are mapped into human-readable activity rather than raw technical event names.",
      },
      {
        title: "Personalized Recommendations",
        body:
          "Content and video ranking uses behavioral signals, viewed-content history, engagement scoring, exploration and cold-start handling while reducing repetitive exposure to already-consumed content.",
      },
      {
        title: "Cloudflare R2 Media Architecture",
        body:
          "Video storage and delivery moved away from Odoo to Cloudflare R2 with a dedicated CDN domain and direct uploads, while preserving existing API contracts. This reduced backend memory pressure and improved media delivery performance.",
      },
      {
        title: "Notification Platform",
        list: [
          "Persistent notification inbox and unread counts",
          "Firebase FCM HTTP v1 push delivery",
          "Campaigns, queues, scheduled notifications and cron jobs",
          "Triggers, retries and delivery/open/click tracking",
          "Device registration and FCM token lifecycle management",
        ],
      },
      {
        title: "Realtime & Deep Links",
        list: [
          "Odoo Bus / WebSocket events without continuous polling",
          "Android App Links and iOS Universal Links",
          "Direct navigation to hotels, videos, activities, packages and destinations",
        ],
      },
      {
        title: "Travel Package Management",
        list: [
          "Main and alternative hotels",
          "Rooms and package-specific pricing",
          "Daily itineraries and included services",
          "Features, notes, gallery and activities",
          "Duration and WhatsApp booking",
          "Full Create / Update / Get / Get All APIs",
        ],
      },
      {
        title: "API Compatibility & Validation",
        body:
          "New fields and application capabilities were added while keeping backward-compatible REST contracts. End-to-end validation covers Dashboard Create → Update → Get and the final mobile-app response to prove data reaches the consumer correctly.",
      },
    ],
    architecture: [
      {
        title: "Travel Platform Topology",
        layers: [
          ["React Dashboard", "Mobile App"],
          ["REST API · JWT"],
          ["Odoo 18 Backend"],
          ["Travel Content", "Packages", "Analytics", "Notifications"],
          ["Recommendation Engine", "Odoo Bus / WebSocket"],
          ["Cloudflare R2 CDN", "Firebase FCM"],
        ],
      },
    ],
    techStack: [
      "Python",
      "Odoo 18",
      "PostgreSQL",
      "REST API",
      "JWT",
      "Cloudflare R2",
      "Firebase FCM HTTP v1",
      "Odoo Bus / WebSocket",
      "React",
      "Flutter / Mobile",
    ],
    takeaways: [
      "Behavioral analytics become much more valuable when raw events are converted into user journeys and product decisions.",
      "Large media delivery should be separated from the business backend while keeping API contracts stable.",
      "Notifications, realtime events and deep links work best as one coordinated engagement architecture rather than isolated features.",
    ],
  },
  {
    slug: "dr-saif-clinic-suite",
    number: "03",
    title: "Dr. Saif Clinic Suite",
    subtitle: "Clinic Operations · Medical Records · Finance · HR · Purchasing",
    titleAr: "Dr. Saif Clinic Suite",
    subtitleAr: "إدارة العيادة · الملف الطبي · المالية · الموارد البشرية · المشتريات",
    summaryAr: "منصة إدارة مركز طبي وتجميلي تجمع الحجوزات والأطباء والملفات الطبية والفواتير والخزائن والموارد البشرية والموردين والمشتريات والتقارير في Backend مركزي مع REST APIs وJWT/RBAC وRealtime وتكامل WhatsApp.",
    category: "Healthcare",
    categories: ["Healthcare", "Business Operations"],
    role: ["Backend Architecture", "Domain Modeling", "REST API Design", "Security & Realtime"],
    domain: "Medical & cosmetic clinic operations",
    platform: "Odoo 18 · REST API · React frontend · WhatsApp · Realtime",
    cover: "/projects/saif/2.png",
    gallery: [
      "/projects/saif/2.png",
      "/projects/saif/3.png",
      "/projects/saif/4.png",
      "/projects/saif/5.png",
      "/projects/saif/1.png",
    ],
    summary:
      "A centralized clinic operations platform designed to connect the full customer journey — appointments, services, medical records, prescriptions, billing, cashboxes, HR, suppliers and reporting — behind a secure API layer for an independent frontend.",
    sections: [
      {
        title: "Clinic Operations",
        list: [
          "Customers and appointments",
          "Calendar and provider conflict prevention",
          "Departments, services, doctors and service providers",
          "Work schedules and operational workflows",
        ],
      },
      {
        title: "Medical Domain",
        list: [
          "Medical records and visits",
          "Prescriptions and attachments",
          "Provider-facing clinical workflows",
          "Controlled access to sensitive medical data",
        ],
      },
      {
        title: "Finance & Cashboxes",
        list: [
          "Invoices and partial/full payments",
          "Receipt vouchers and account statements",
          "Cashboxes, expenses and financial reporting",
          "Traceable customer financial workflows",
        ],
      },
      {
        title: "HR, Payroll & Employee Operations",
        list: [
          "Employees and role-linked access",
          "Payroll and salary advances",
          "Operational activation/deactivation without losing history",
          "Auditability for sensitive staff actions",
        ],
      },
      {
        title: "Suppliers & Purchasing",
        list: [
          "Suppliers and purchase invoices",
          "Partial, full and advance payments",
          "Purchase returns and refunds",
          "Supplier statements and purchasing reports",
        ],
      },
      {
        title: "Security, Realtime & Integrations",
        list: [
          "JWT authentication and role-based access control",
          "Odoo Bus / WebSocket realtime notifications",
          "WhatsApp OTP, alerts and reminders",
          "Audit logging for critical operations",
        ],
      },
      {
        title: "API-First Delivery",
        body:
          "The backend is structured around REST contracts documented through OpenAPI / Apidog so the React frontend can evolve independently while relying on consistent validation, authorization and business-rule enforcement.",
      },
    ],
    architecture: [
      {
        title: "Clinic Platform Architecture",
        layers: [
          ["React Frontend"],
          ["REST API · JWT · RBAC"],
          ["Odoo 18 Backend"],
          ["Appointments", "Medical", "Finance", "HR", "Purchasing"],
          ["Realtime / WhatsApp / Audit"],
          ["PostgreSQL"],
        ],
      },
    ],
    techStack: [
      "Python",
      "Odoo 18",
      "PostgreSQL",
      "REST API",
      "JWT",
      "RBAC",
      "Odoo Bus / WebSocket",
      "WhatsApp Integration",
      "OpenAPI / Apidog",
      "React",
    ],
    takeaways: [
      "A clinic platform is strongest when clinical, operational and financial workflows share consistent domain rules without collapsing into one monolith.",
      "Role-based access and auditability are core architecture for sensitive medical and financial operations.",
      "API-first boundaries allow a modern frontend to evolve independently from the ERP/business backend.",
    ],
  },
  {
    slug: "braces",
    number: "04",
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
    number: "05",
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
    number: "06",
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
    number: "07",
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
    number: "08",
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
    number: "09",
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