import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import StartPage from './pages/StartPage.jsx'
import AssessmentPage from './pages/AssessmentPage.jsx'
import SubmitConfirmPage from './pages/SubmitConfirmPage.jsx'
import CompletionPage from './pages/CompletionPage.jsx'
import PreviewPage from './pages/PreviewPage.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StartPage />} />
        <Route path="/start" element={<StartPage />} />
        <Route path="/assessment" element={<AssessmentPage />} />
        <Route path="/preview" element={<PreviewPage />} />
        <Route path="/submit" element={<SubmitConfirmPage />} />
        <Route path="/complete" element={<CompletionPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
