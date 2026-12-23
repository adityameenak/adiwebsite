import React, { Suspense, lazy } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import App from './App.jsx'
import ExperiencePage from './pages/ExperiencePage.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import EducationPage from './pages/EducationPage.jsx'
import WritingPage from './pages/WritingPage.jsx'
import ScrollManager from './components/ScrollManager.jsx'
import AdiAssistant from './components/assistant/AdiAssistant.jsx'
import './index.css'

// Article styles and math fonts load only when an article is opened.
const ArticlePage = lazy(() => import('./pages/ArticlePage.jsx'))

// Section entrances only hide content once this script is running.
document.documentElement.classList.add('js-reveal')

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/writing" element={<WritingPage />} />
        <Route path="/writing/:slug" element={<Suspense fallback={<div className="site" />}><ArticlePage /></Suspense>} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/education" element={<EducationPage />} />
        <Route path="/awards" element={<Navigate to="/education" replace />} />
      </Routes>
      <AdiAssistant />
      <Analytics />
    </BrowserRouter>
  </React.StrictMode>,
)
