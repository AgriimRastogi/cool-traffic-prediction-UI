import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Overview from './pages/Overview';
import Notices from './pages/Notices';
import RoutePlanner from './pages/RoutePlanner';

export default function App() {
  const location = useLocation();

  return (
    <>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Landing />} />
        <Route path="/overview" element={<Overview />} />
        <Route path="/notices" element={<Notices />} />
        <Route path="/route-planner" element={<RoutePlanner />} />
      </Routes>
      <Navbar />
    </>
  );
}
