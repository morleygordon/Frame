import {
  AlarmClock,
  Aperture,
  BarChart3,
  BookCopy,
  BookOpen,
  Building2,
  CalendarDays,
  Camera,
  ClipboardList,
  Contact,
  DollarSign,
  FileSpreadsheet,
  FileText,
  Film,
  Gift,
  Globe2,
  History,
  Image as ImageIcon,
  Instagram,
  Layers,
  LayoutDashboard,
  Map,
  Megaphone,
  Mic,
  Notebook,
  Palette,
  PenLine,
  Percent,
  PieChart,
  Plane,
  Radio,
  Printer,
  Receipt,
  Scale,
  ScrollText,
  Send,
  Settings2,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  Type,
  Users,
  UsersRound,
  Wallet,
  Wand2,
  Wrench
} from 'lucide-react'

export const NAV_SECTIONS = [
  {
    label: 'Daily',
    items: [
      { to: '/', label: 'Morning', icon: AlarmClock },
      { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard }
    ]
  },
  {
    label: 'Creative',
    items: [
      { to: '/rating', label: 'Rating', icon: Aperture },
      { to: '/sequencing', label: 'Sequencing', icon: Layers },
      { to: '/edit-review', label: 'Edit review', icon: ImageIcon },
      { to: '/debrief', label: 'Debrief', icon: Mic },
      { to: '/archive', label: 'Archive', icon: Film },
      { to: '/caption-title', label: 'Captions', icon: Type },
      { to: '/photobook', label: 'Photobook', icon: BookCopy },
      { to: '/artist-statement', label: 'Statement', icon: PenLine }
    ]
  },
  {
    label: 'Discovery',
    items: [
      { to: '/500', label: 'The 500', icon: Globe2 },
      { to: '/city-planner', label: 'City planner', icon: Map },
      { to: '/museums', label: 'Museums', icon: Building2 },
      { to: '/festivals', label: 'Festivals', icon: CalendarDays },
      { to: '/collectives', label: 'Collectives', icon: UsersRound }
    ]
  },
  {
    label: 'Business',
    items: [
      { to: '/submissions', label: 'Submissions', icon: Send },
      { to: '/email-arsenal', label: 'Email 20', icon: Megaphone },
      { to: '/marketing', label: 'Marketing', icon: TrendingUp },
      { to: '/press-kit', label: 'Press kit', icon: FileText },
      { to: '/website-intel', label: 'Website', icon: Globe2 },
      { to: '/instagram', label: 'Instagram', icon: Instagram }
    ]
  },
  {
    label: 'Finance',
    items: [
      { to: '/expenses', label: 'Expenses', icon: Wallet },
      { to: '/tax', label: 'Tax', icon: Percent },
      { to: '/invoices', label: 'Invoices', icon: Receipt },
      { to: '/pl', label: 'P&L', icon: PieChart },
      { to: '/pricing', label: 'Pricing', icon: DollarSign }
    ]
  },
  {
    label: 'Learning',
    items: [
      { to: '/photographers', label: 'Directory', icon: Users },
      { to: '/reading', label: 'Reading', icon: BookOpen },
      { to: '/films', label: 'Films', icon: Film },
      { to: '/podcasts', label: 'Podcasts', icon: Radio },
      { to: '/timeline', label: 'Timeline', icon: History }
    ]
  },
  {
    label: 'Field & print',
    items: [
      { to: '/settings-guide', label: 'Camera', icon: Camera },
      { to: '/aesthetic', label: 'Aesthetic', icon: Palette },
      { to: '/constraints', label: 'Constraints', icon: SlidersHorizontal },
      { to: '/presets', label: 'Presets', icon: Wand2 },
      { to: '/labs', label: 'Labs', icon: Printer },
      { to: '/color', label: 'Color', icon: Sparkles },
      { to: '/lightroom', label: 'Lightroom', icon: ImageIcon }
    ]
  },
  {
    label: 'Sales',
    items: [
      { to: '/editions', label: 'Editions', icon: ScrollText },
      { to: '/certificate', label: 'CoA', icon: FileSpreadsheet },
      { to: '/collectors', label: 'Collectors', icon: BookOpen }
    ]
  },
  {
    label: 'Network',
    items: [
      { to: '/contacts', label: 'Contacts', icon: Contact },
      { to: '/grants', label: 'Grants', icon: Gift },
      { to: '/residency', label: 'Residency', icon: Plane },
      { to: '/portfolio-reviews', label: 'Reviews', icon: ClipboardList },
      { to: '/peers', label: 'Peers', icon: Users },
      { to: '/career-arc', label: 'Career arc', icon: TrendingUp },
      { to: '/analytics', label: 'Analytics', icon: BarChart3 }
    ]
  },
  {
    label: 'Legal & notes',
    items: [
      { to: '/legal', label: 'Legal', icon: Scale },
      { to: '/journal', label: 'Journal', icon: Notebook },
      { to: '/gear-alerts', label: 'Gear', icon: Wrench },
      { to: '/app-settings', label: 'App', icon: Settings2 }
    ]
  }
]

export const FLAT_NAV = NAV_SECTIONS.flatMap((s) => s.items)
