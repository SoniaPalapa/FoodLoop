import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { FoodProvider } from './context/FoodContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import BrowseFood from './pages/BrowseFood';
import Login from './pages/Login';
import Register from './pages/Register';
import DonorDashboard from './pages/DonorDashboard';
import AddFood from './pages/AddFood';
import PhasePlaceholder from './pages/PhasePlaceholder';

function App() {
  return (
    <AuthProvider>
      <FoodProvider>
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
                <Route path="/donor-dashboard" element={<DonorDashboard />} />
                <Route path="/add-food" element={<AddFood />} />
                <Route
                  path="/food/:id"
                  element={
                    <PhasePlaceholder
                      title="Food Details"
                      phaseLabel="Coming in Phase 4"
                      description="Full food details, allergen notes, and single-receiver claiming workflows will be built next."
                    />
                  }
                />
                <Route
                  path="/dashboard"
                  element={
                    <PhasePlaceholder
                      title="Receiver Dashboard"
                      phaseLabel="Coming in Next Phase"
                      description="Receiver Dashboard and My Claims tracking will be built in the upcoming phase."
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
      </FoodProvider>
    </AuthProvider>
  );
}

export default App;