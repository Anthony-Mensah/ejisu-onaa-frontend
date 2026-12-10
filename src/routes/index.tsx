import { createBrowserRouter } from 'react-router-dom'

import { RootLayout } from '@/components/layout/RootLayout'
import { AboutPage } from '@/pages/AboutPage'
import { ContactPage } from '@/pages/ContactPage'
import { DesignPreviewPage } from '@/pages/DesignPreviewPage'
import { DevelopmentSustainabilityPage } from '@/pages/DevelopmentSustainabilityPage'
import { GalleryPage } from '@/pages/GalleryPage'
import { HomePage } from '@/pages/HomePage'
import { InvestmentOpportunitiesPage } from '@/pages/InvestmentOpportunitiesPage'
import { NewsArticlePage } from '@/pages/NewsArticlePage'
import { NewsEventsPage } from '@/pages/NewsEventsPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'opportunities', element: <InvestmentOpportunitiesPage /> },
      { path: 'development', element: <DevelopmentSustainabilityPage /> },
      { path: 'news', element: <NewsEventsPage /> },
      { path: 'news/:slug', element: <NewsArticlePage /> },
      { path: 'gallery', element: <GalleryPage /> },
      { path: 'contact', element: <ContactPage /> },
    ],
  },
  {
    path: '/design-preview',
    element: <DesignPreviewPage />,
  },
])
