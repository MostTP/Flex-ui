import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import Browse from './pages/Browse'
import Sell from './pages/Sell'
import Login from './pages/Login'
import Profile from './pages/Profile'
import ListingDetail from './pages/ListingDetail'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/browse" element={<Browse />} />
      <Route path="/sell" element={<Sell />} />
      <Route path="/login" element={<Login />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/listing/:id" element={<ListingDetail />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
