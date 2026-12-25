import type { IconName } from './components/Icon'

export type Category = 'sales' | 'operations' | 'institutions'

export interface Offering {
  id: string
  title: string
  summary: string
  detail: string
  icon: IconName
  /** Services are what we do; industries are who we do it for. */
  kind: 'service' | 'industry'
  category?: Category
}

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: 'sales', label: 'Sales & support' },
  { id: 'operations', label: 'Operations & fieldwork' },
  { id: 'institutions', label: 'Business & institutions' },
]

export const OFFERINGS: Offering[] = [
  {
    id: 'odoo',
    kind: 'service',
    icon: 'box',
    title: 'Odoo Implementation',
    summary: 'Connect sales, purchasing, accounting and inventory in Odoo.',
    detail:
      'We map your processes, customize modules and import existing records. Before launch, your team tests real scenarios such as a sale with partial delivery and payment.',
  },
  {
    id: 'erpnext',
    kind: 'service',
    icon: 'chart',
    title: 'ERPNext Deployment',
    summary: 'Manage production, distribution and finance in one system.',
    detail:
      'We set up warehouses, bills of materials, purchasing and multi-currency import and export workflows. We reconcile opening balances and stock counts before switching over.',
  },
  {
    id: 'custom-software',
    kind: 'service',
    icon: 'code',
    title: 'Custom Software',
    summary: 'Build web and mobile tools around your business processes.',
    detail:
      'We design interfaces, develop custom ERP modules and build applications for tasks such as field reporting, customer self-service and management dashboards.',
  },
  {
    id: 'automation',
    kind: 'service',
    icon: 'flow',
    title: 'Automation & Integration',
    summary: 'Connect existing systems and automate repetitive work.',
    detail:
      'We link third-party applications through APIs, automate approvals and set up alerts. For example, a low stock balance can trigger a purchase request for a manager to review.',
  },
  {
    id: 'training',
    kind: 'service',
    icon: 'school',
    title: 'Corporate ERP Training',
    summary: 'Learn daily tasks in English or Amharic with practical exercises.',
    detail:
      'Finance, HR, sales and warehouse staff practice their own workflows with sample records. We also train administrators to manage permissions and support new employees.',
  },
  {
    id: 'hosting',
    kind: 'service',
    icon: 'help',
    title: 'Hosting & IT Support',
    summary: 'Choose cloud or on-site hosting with local support after launch.',
    detail:
      'We plan deployment, data migration, backups and upgrades, and agree on support hours and response times. Our team helps resolve issues remotely or on site.',
  },
  {
    id: 'security',
    kind: 'service',
    icon: 'shield',
    title: 'Security & Data Protection',
    summary: 'Protect accounts, records and backups against ransomware and payment fraud.',
    detail:
      'Most incidents start somewhere ordinary: a reused password, an invoice with changed bank details, an unpatched server or a backup nobody ever restored. We set least-privilege roles and two-factor login, patch Odoo, ERPNext and the servers under them on a schedule, encrypt data in transit and at rest, keep an offline backup copy and test a real restore, and leave an audit trail of who changed what. We also train your staff to recognise phishing and payment-change requests, and agree a written recovery plan before it is needed.',
  },

  {
    id: 'small-business-sites',
    kind: 'industry',
    category: 'sales',
    icon: 'web',
    title: 'Small Business Websites',
    summary: 'Give customers one link for your services, hours, location and prices.',
    detail:
      'For a salon, repair shop or local professional, we build a fast mobile website in Amharic and English. Customers can get directions, call, request a booking or start a WhatsApp chat. You can update prices and photos yourself.',
  },
  {
    id: 'social-stores',
    kind: 'industry',
    category: 'sales',
    icon: 'bag',
    title: 'Online Stores for Social Sellers',
    summary: 'Turn Instagram, Telegram and TikTok traffic into orders on your own website.',
    detail:
      'Share a storefront link in your bio. Shoppers choose sizes and colors, see stock, prices in birr, delivery fees and return terms, then order without a long chat. Track pickup, cash on delivery and online payments from one order list.',
  },
  {
    id: 'restaurants',
    kind: 'industry',
    category: 'sales',
    icon: 'food',
    title: 'Restaurant & Café Systems',
    summary: 'Send table, takeaway and delivery orders straight to the kitchen.',
    detail:
      'Guests can scan a QR menu or order through a waiter. Kitchen staff see special requests and mark dishes ready. Cashiers split bills, record payments and close shifts. Owners can compare ingredient use with sales and track waste.',
  },
  {
    id: 'messaging-support',
    kind: 'industry',
    category: 'sales',
    icon: 'chat',
    title: 'WhatsApp & Telegram Support',
    summary: 'Keep customer questions from getting lost between agents.',
    detail:
      'Connect WhatsApp Business and a Telegram bot to a shared inbox, with optional website chat and email. Assign conversations, answer common questions in Amharic or English and hand complex cases to a person with the order history attached. Channel connections depend on provider approval and access.',
  },
  {
    id: 'construction',
    kind: 'industry',
    category: 'operations',
    icon: 'build',
    title: 'Construction Site Management',
    summary: 'Track materials, labor and costs across multiple sites.',
    detail:
      'Compare planned quantities with cement, steel and other materials received and used. Foremen can submit daily progress photos, attendance and purchase requests. Managers can review price changes and approve variations before updating the budget.',
  },
  {
    id: 'delivery',
    kind: 'industry',
    category: 'operations',
    icon: 'truck',
    title: 'Delivery & Dispatch',
    summary: 'Give drivers a map pin, nearby landmark and phone number for each stop.',
    detail:
      'Set fees by delivery zone and show customers an estimated arrival window. Assign orders to riders, record failed attempts and proof of delivery, then compare cash collected with the amount due at the end of each shift.',
  },
  {
    id: 'reconciliation',
    kind: 'industry',
    category: 'operations',
    icon: 'chart',
    title: 'Payment Reconciliation',
    summary: 'Match cash, bank transfers and mobile money to the right orders.',
    detail:
      'Import bank or telebirr merchant statements and match references and amounts to sales. Flag duplicates, short payments and missing deposits for review. Direct connections require access from the payment provider.',
  },
  {
    id: 'field-reporting',
    kind: 'industry',
    category: 'operations',
    icon: 'flow',
    title: 'Offline Field Reporting',
    summary: 'Record visits and inspections even when mobile data drops out.',
    detail:
      'Agricultural cooperatives, NGOs and field teams can use multilingual forms to capture observations and photos offline. Sync completed reports when connectivity returns, flag duplicate records and review outstanding visits by district.',
  },
  {
    id: 'hr-payroll',
    kind: 'industry',
    category: 'institutions',
    icon: 'people',
    title: 'HR & Payroll',
    summary: 'Connect attendance, leave and payroll.',
    detail:
      'Import biometric attendance records, including ZKTeco logs. Configure Ethiopian payroll, tax and pension rules and review payslips before posting to finance.',
  },
  {
    id: 'healthcare',
    kind: 'industry',
    category: 'institutions',
    icon: 'health',
    title: 'Healthcare',
    summary: 'Manage patient visits and clinic billing.',
    detail:
      'Coordinate registration, appointments, clinical records, pharmacy stock and payments across hospital departments with role-based access.',
  },
  {
    id: 'education',
    kind: 'industry',
    category: 'institutions',
    icon: 'school',
    title: 'Education',
    summary: 'Bring school administration into one place.',
    detail:
      'Manage admissions, class lists, attendance, fees and exams. Give parents updates about their children through a shared communication channel.',
  },
  {
    id: 'pos',
    kind: 'industry',
    category: 'institutions',
    icon: 'chart',
    title: 'Point of Sale',
    summary: 'Run retail, restaurant and hotel operations.',
    detail:
      'Link cashier transactions with stock and accounting. Route orders to the kitchen or connect hotel reservations with front desk, rooms and housekeeping.',
  },
]

export const SERVICES = OFFERINGS.filter((o) => o.kind === 'service')
export const INDUSTRIES = OFFERINGS.filter((o) => o.kind === 'industry')

export const FAQS = [
  {
    q: 'Should we choose Odoo or ERPNext?',
    a: 'Odoo offers a large catalogue of business apps. ERPNext is a good starting point for complex stock and production workflows. We compare both using your transaction volume, reporting needs and budget.',
  },
  {
    q: 'Can we use our own servers?',
    a: 'Yes. We can deploy on your servers or in the cloud. We review connectivity, data location and maintenance responsibilities before recommending a setup.',
  },
  {
    q: 'How do you keep our systems and data secure?',
    a: 'Ransomware and third-party supply-chain compromises now account for a large share of business breaches worldwide, and most of them begin with stolen credentials or an unpatched system rather than anything exotic. We work to least-privilege roles, two-factor login, scheduled patching, encrypted and tested backups, and a full audit trail, and you choose whether data stays on your own servers or in the cloud. No provider can promise you will never be targeted; what we commit to is a tested recovery and a named person to call.',
  },
  {
    q: 'What should we include in a quote request?',
    a: 'Tell us your industry, number of users, existing tools and the first process you want to improve. Include any deadlines and integrations.',
  },
]

export const HERO_SLIDES = [
  {
    title: 'ERP & Software Solutions',
    copy: 'We build websites, online stores and custom software for Ethiopian businesses, from a first storefront to a full Odoo or ERPNext rollout.',
    // Illustrative figures for the hero dashboard — a product shot, not reported metrics.
    panel: {
      kpis: [
        { label: 'Revenue', value: 'ETB 1.2M', delta: '+18%' },
        { label: 'Orders', value: '348', delta: '+9%' },
        { label: 'Uptime', value: '99.9%', delta: '30d' },
      ],
      bars: [38, 52, 44, 68, 59, 82, 95],
      rows: ['Storefront orders → Sales', 'Payments reconciled', 'Nightly backup complete'],
    },
  },
  {
    title: 'Odoo & ERPNext Deployment',
    copy: 'Connect finance, sales and inventory with a tailored ERP setup, data migration and hands-on training.',
    panel: {
      kpis: [
        { label: 'Modules', value: '14', delta: 'live' },
        { label: 'Records', value: '86k', delta: 'migrated' },
        { label: 'Stock', value: '98%', delta: 'accurate' },
      ],
      bars: [30, 46, 61, 55, 74, 88, 92],
      rows: ['Finance → Sales', 'Inventory → Purchase', 'Staff trained in Amharic'],
    },
  },
  {
    title: 'Custom Software Development',
    copy: 'Give your team web and mobile applications built around the way they work, connected to the tools they already use.',
    panel: {
      kpis: [
        { label: 'Active users', value: '1,240', delta: '+24%' },
        { label: 'Releases', value: '26', delta: 'this year' },
        { label: 'API calls', value: '4.8M', delta: '/mo' },
      ],
      bars: [44, 35, 58, 72, 66, 85, 98],
      rows: ['Mobile app → ERP', 'Single sign-on enabled', 'Offline sync ready'],
    },
  },
]

/** Set once contact details are confirmed; the UI falls back to a downloadable brief. */
export const CONTACT_EMAIL = ''

/** Calendly scheduling link, e.g. https://calendly.com/umma-it/30min — empty falls back to the email form. */
export const CALENDLY_URL = 'https://calendly.com/meetumma/30min'

export interface Work {
  title: string
  url: string
  icon: IconName
  blurb: string
}

/** Live demos only — a dead link costs more trust than an empty section. Verify before adding. */
export const WORK: Work[] = [
  {
    title: 'Construction ERP',
    url: 'https://contruction-erp-prototype.vercel.app',
    icon: 'build',
    blurb:
      'Follow every site from bill of quantities to final payment: approve progress claims, hold subcontractors to their contracts, raise purchase requests and see cost against budget per project. Runs in English and Arabic.',
  },
  {
    title: 'DineLoop',
    url: 'https://dineloop-pi.vercel.app',
    icon: 'food',
    blurb:
      'Guests order from the table by scanning a QR code, the kitchen receives each order without a waiter rewriting it, and the owner sees at the end of the day what sold and what guests complained about.',
  },
  {
    title: 'Bright Minds',
    url: 'https://brightminds-learn-flow.vercel.app',
    icon: 'school',
    blurb:
      'Parents browse programmes, check schedules and enrol their child online instead of calling the office, so staff spend less of the day on the phone.',
  },
  {
    title: 'BIRTU',
    url: 'https://birtu.vercel.app',
    icon: 'health',
    blurb:
      'A health companion built for Ethiopian users, designed to stay usable on an ordinary phone and a slow connection.',
  },
  {
    title: 'MediTrust',
    url: 'https://medicprescriptiontrust.vercel.app',
    icon: 'health',
    blurb:
      'A pharmacy can confirm a prescription is genuine and has not already been dispensed before handing over the medicine.',
  },
  {
    title: 'ScholarXiv',
    url: 'https://sabeel-research-guide.ethiodeploy.com',
    icon: 'chat',
    blurb:
      'Ask questions about a research paper out loud and pick up the next session where the last one stopped.',
  },
]
