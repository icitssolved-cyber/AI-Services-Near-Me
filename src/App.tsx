import React from 'react';
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { SiteProvider } from './context/SiteContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ServicesHubPage } from './pages/ServicesHubPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { AutomotiveBdcPage } from './pages/AutomotiveBdcPage';
import { VideoGenerationPage } from './pages/VideoGenerationPage';
import { IndustriesHubPage, IndustryDetailPage } from './pages/IndustriesPage';
import { MarketplacePage } from './pages/MarketplacePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { PricingPage } from './pages/PricingPage';
import { ResourcesHubPage, ArticleDetailPage } from './pages/ResourcesPage';
import {
  AboutPage,
  BookConsultationPage,
  ContactPage,
  LegalDocumentPage,
  LocalServiceAreaPage,
} from './pages/CompanyAndLocalPages';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';

const STANDARD_SERVICE_SLUGS = [
  'ai-customer-acquisition',
  'ai-customer-follow-up',
  'ai-lead-generation',
  'ai-automation-services',
  'ai-agents',
  'ai-phone-agents',
  'ai-appointment-booking',
  'ai-crm-automation',
  'ai-consulting',
];

export default function App() {
  return (
    <ErrorBoundary>
      <SiteProvider>
        <BrowserRouter>
          <Routes>
            {/* Dedicated Admin Portal Route (No public header/footer, noindex) */}
            <Route path="/admin" element={<AdminDashboardPage />} />

            {/* Public SEO Multipage Website */}
            <Route
              path="/*"
              element={
                <Layout>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/ai-services" element={<ServicesHubPage />} />
                    <Route path="/ai-video-generation" element={<VideoGenerationPage />} />
                    <Route path="/automotive-ai-bdc" element={<AutomotiveBdcPage />} />

                    {STANDARD_SERVICE_SLUGS.map((slug) => (
                      <Route
                        key={slug}
                        path={`/${slug}`}
                        element={<ServiceDetailPage slug={slug} />}
                      />
                    ))}

                    <Route path="/industries" element={<IndustriesHubPage />} />
                    <Route path="/industries/:slug" element={<IndustryDetailPage />} />

                    <Route path="/ai-products" element={<MarketplacePage />} />
                    <Route path="/how-it-works" element={<HowItWorksPage />} />
                    <Route path="/pricing" element={<PricingPage />} />

                    <Route path="/resources" element={<ResourcesHubPage />} />
                    <Route path="/resources/:slug" element={<ArticleDetailPage />} />

                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/book-consultation" element={<BookConsultationPage />} />

                    {/* Meaningful Local Service Area Pages (Phoenixville & Pennsylvania) */}
                    <Route
                      path="/ai-automation-pennsylvania"
                      element={<LocalServiceAreaPage region="pennsylvania" />}
                    />
                    <Route
                      path="/ai-services-phoenixville"
                      element={<LocalServiceAreaPage region="phoenixville" />}
                    />

                    {/* Editable Legal Drafts */}
                    <Route
                      path="/privacy-policy"
                      element={<LegalDocumentPage docKey="privacyPolicy" path="/privacy-policy" />}
                    />
                    <Route
                      path="/terms-and-conditions"
                      element={
                        <LegalDocumentPage
                          docKey="termsConditions"
                          path="/terms-and-conditions"
                        />
                      }
                    />
                    <Route
                      path="/accessibility"
                      element={<LegalDocumentPage docKey="accessibility" path="/accessibility" />}
                    />
                    <Route
                      path="/communication-preferences"
                      element={
                        <LegalDocumentPage
                          docKey="communicationPreferences"
                          path="/communication-preferences"
                        />
                      }
                    />

                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </Layout>
              }
            />
          </Routes>
        </BrowserRouter>
      </SiteProvider>
    </ErrorBoundary>
  );
}
