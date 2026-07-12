import { BrowserRouter, Route, Routes } from 'react-router-dom'
import SiteLayout from './components/SiteLayout'
import BookmarkToolkitPage from './pages/BookmarkToolkitPage'
import BookmarkToolkitPrivacyPage from './pages/BookmarkToolkitPrivacyPage'
import DepremTakibiPage from './pages/DepremTakibiPage'
import HomePage from './pages/HomePage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route
            path="tools/sinemarka-bookmark-toolkit"
            element={<BookmarkToolkitPage />}
          />
          <Route
            path="tools/sinemarka-bookmark-toolkit/privacy"
            element={<BookmarkToolkitPrivacyPage />}
          />
          <Route path="tools/deprem-takibi" element={<DepremTakibiPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
