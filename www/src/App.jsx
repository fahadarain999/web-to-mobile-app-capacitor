import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import SellerDashboard from './pages/SellerDashboard';
import AddListing from './pages/AddListing';
import ListingDetails from './pages/ListingDetails';
import TestDataPage from './pages/TestDataPage';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        {/* Default route - redirect to login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Authentication routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Seller routes */}
        <Route path="/seller-dashboard" element={<SellerDashboard />} />
        <Route path="/add-listing" element={<AddListing />} />
        <Route path="/listing/:id" element={<ListingDetails />} />
        <Route path="/test-data" element={<TestDataPage />} />

        {/* Catch all - redirect to login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
