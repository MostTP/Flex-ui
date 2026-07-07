import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Listings from './pages/Listings'
import ListingDetail from './pages/ListingDetail'
import Sell from './pages/Sell'
import Profile from './pages/Profile'
import MyListings from './pages/MyListings'
import HowItWorks from './pages/HowItWorks'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="listings" element={<Listings />} />
        <Route path="listings/:id" element={<ListingDetail />} />
        <Route path="sell" element={<Sell />} />
        <Route path="profile" element={<Profile />} />
        <Route path="my-listings" element={<MyListings />} />
        <Route path="how-it-works" element={<HowItWorks />} />
      </Route>
    </Routes>
  )
}

export default App