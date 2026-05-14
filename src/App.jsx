import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomeMorning from './pages/HomeMorning'
import Dashboard from './pages/Dashboard'
import Rating from './pages/Rating'
import Sequencing from './pages/Sequencing'
import EditReview from './pages/EditReview'
import Debrief from './pages/Debrief'
import Archive from './pages/Archive'
import Locations500 from './pages/Locations500'
import CityPlanner from './pages/CityPlanner'
import MuseumsGalleries from './pages/MuseumsGalleries'
import FestivalsCalendar from './pages/FestivalsCalendar'
import SubmissionsTracker from './pages/SubmissionsTracker'
import EmailArsenal from './pages/EmailArsenal'
import MarketingPlan from './pages/MarketingPlan'
import PressKit from './pages/PressKit'
import WebsiteIntel from './pages/WebsiteIntel'
import InstagramStrategy from './pages/InstagramStrategy'
import Expenses from './pages/Expenses'
import TaxCenter from './pages/TaxCenter'
import InvoicesPage from './pages/InvoicesPage'
import PLDashboard from './pages/PLDashboard'
import ReadingListPage from './pages/ReadingListPage'
import FilmsPage from './pages/FilmsPage'
import PodcastsPage from './pages/PodcastsPage'
import PhotoTimeline from './pages/PhotoTimeline'
import Photographers from './pages/Photographers'
import SettingsGuide from './pages/SettingsGuide'
import Aesthetic from './pages/Aesthetic'
import Constraints from './pages/Constraints'
import DevelopPresets from './pages/DevelopPresets'
import Labs from './pages/Labs'
import Color from './pages/Color'
import Lightroom from './pages/Lightroom'
import Collectors from './pages/Collectors'
import EditionsPage from './pages/EditionsPage'
import Certificate from './pages/Certificate'
import Peers from './pages/Peers'
import Pricing from './pages/Pricing'
import ContactsPage from './pages/ContactsPage'
import GrantsPage from './pages/GrantsPage'
import ResidencyPage from './pages/ResidencyPage'
import PortfolioReviews from './pages/PortfolioReviews'
import CareerArc from './pages/CareerArc'
import AnalyticsPage from './pages/AnalyticsPage'
import CaptionTitle from './pages/CaptionTitle'
import PhotobookPipeline from './pages/PhotobookPipeline'
import CollectivesPage from './pages/CollectivesPage'
import ArtistStatement from './pages/ArtistStatement'
import LegalDocs from './pages/LegalDocs'
import JournalPage from './pages/JournalPage'
import GearAlerts from './pages/GearAlerts'
import AppSettings from './pages/AppSettings'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomeMorning />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/rating" element={<Rating />} />
        <Route path="/sequencing" element={<Sequencing />} />
        <Route path="/edit-review" element={<EditReview />} />
        <Route path="/debrief" element={<Debrief />} />
        <Route path="/archive" element={<Archive />} />
        <Route path="/500" element={<Locations500 />} />
        <Route path="/city-planner" element={<CityPlanner />} />
        <Route path="/museums" element={<MuseumsGalleries />} />
        <Route path="/festivals" element={<FestivalsCalendar />} />
        <Route path="/collectives" element={<CollectivesPage />} />
        <Route path="/submissions" element={<SubmissionsTracker />} />
        <Route path="/email-arsenal" element={<EmailArsenal />} />
        <Route path="/marketing" element={<MarketingPlan />} />
        <Route path="/press-kit" element={<PressKit />} />
        <Route path="/website-intel" element={<WebsiteIntel />} />
        <Route path="/instagram" element={<InstagramStrategy />} />
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/tax" element={<TaxCenter />} />
        <Route path="/invoices" element={<InvoicesPage />} />
        <Route path="/pl" element={<PLDashboard />} />
        <Route path="/reading" element={<ReadingListPage />} />
        <Route path="/films" element={<FilmsPage />} />
        <Route path="/podcasts" element={<PodcastsPage />} />
        <Route path="/timeline" element={<PhotoTimeline />} />
        <Route path="/photographers" element={<Photographers />} />
        <Route path="/settings-guide" element={<SettingsGuide />} />
        <Route path="/aesthetic" element={<Aesthetic />} />
        <Route path="/constraints" element={<Constraints />} />
        <Route path="/presets" element={<DevelopPresets />} />
        <Route path="/labs" element={<Labs />} />
        <Route path="/color" element={<Color />} />
        <Route path="/lightroom" element={<Lightroom />} />
        <Route path="/editions" element={<EditionsPage />} />
        <Route path="/certificate" element={<Certificate />} />
        <Route path="/collectors" element={<Collectors />} />
        <Route path="/peers" element={<Peers />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/contacts" element={<ContactsPage />} />
        <Route path="/grants" element={<GrantsPage />} />
        <Route path="/residency" element={<ResidencyPage />} />
        <Route path="/portfolio-reviews" element={<PortfolioReviews />} />
        <Route path="/career-arc" element={<CareerArc />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/caption-title" element={<CaptionTitle />} />
        <Route path="/photobook" element={<PhotobookPipeline />} />
        <Route path="/artist-statement" element={<ArtistStatement />} />
        <Route path="/legal" element={<LegalDocs />} />
        <Route path="/journal" element={<JournalPage />} />
        <Route path="/gear-alerts" element={<GearAlerts />} />
        <Route path="/app-settings" element={<AppSettings />} />
      </Route>
    </Routes>
  )
}
