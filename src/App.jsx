import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import BuggyPage from './pages/BuggyPage'
import FixedPage from './pages/FixedPage'
import WalkthroughPage from './pages/WalkthroughPage'
import SummaryPage from './pages/SummaryPage'

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/"             element={<Home />} />
        <Route path="/buggy"        element={<BuggyPage />} />
        <Route path="/fixed"        element={<FixedPage />} />
        <Route path="/walkthrough"  element={<WalkthroughPage />} />
        <Route path="/summary"      element={<SummaryPage />} />
      </Routes>
    </>
  )
}
