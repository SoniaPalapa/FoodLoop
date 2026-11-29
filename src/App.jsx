import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import BrowseFood from './pages/BrowseFood';
import Login from './pages/Login';
import Register from './pages/Register';
import PhasePlaceholder from './pages/PhasePlaceholder';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="app-layout">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/browse" element={<BrowseFood />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route
                path="/food/:id"
                element={
                  <PhasePlaceholder
                    title="Food Details"
                    phaseLabel="Coming in Phase 3"
                    description="Full food details, allergen warnings, and claiming workflows will be added in an upcoming phase."
                  />
                }
              />
              <Route
                path="/dashboard"
                element={
                  <PhasePlaceholder
                    title="Donor & Receiver Dashboards"
                    phaseLabel="Coming in Next Phase"
                    description="Role-specific Donor and Receiver dashboards, Add Food, My Listings, and My Claims will be built next."
                  />
                }
              />
              <Route
                path="/contact"
                element={
                  <PhasePlaceholder
                    title="Contact Us"
                    phaseLabel="Coming in Later Phase"
                    description="The validated Contact Us support form will be built in a later phase."
                  />
                }
              />
              <Route
                path="*"
                element={
                  <PhasePlaceholder
                    title="Page Not Found"
                    phaseLabel="404"
                    description="The page you are looking for does not exist. Use the buttons below to return to FoodLoop."
                  />
                }
              />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;