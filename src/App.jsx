import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import SignupPage from "./pages/auth/SignupPage";
import Homepage from "./pages/Homepage";
import SignInPage from "./pages/auth/SigninPage";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import AllStation from "./pages/allStation"
import StationDetails from "./pages/StationDetails"
import CreateStation from "./pages/CreateStation";
import UpdateStation from "./pages/UpdateStation";
import EditReview from "./pages/EditReview";
import FuelCalculator from "./pages/FuelCalculator";
function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/sign-up" element={<SignupPage />} />
        <Route path="/sign-in" element={<SignInPage />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        {/*stations*/}
        <Route path="/stations" element={<ProtectedRoute><AllStation /></ProtectedRoute>} />
        <Route path="/stations/:stationId/update" element={<ProtectedRoute><UpdateStation /></ProtectedRoute>} />
        <Route path="/stations/:stationId" element={<ProtectedRoute>< StationDetails /></ProtectedRoute>} />
        <Route path="/stations/create" element={<CreateStation />} />
        <Route path="/reviews/:ReviewId/edit"element={<ProtectedRoute><EditReview /></ProtectedRoute>}/>
        <Route path="/fuel-calculator" element={<FuelCalculator />} />


      </Routes>
    </div>
  );
}

export default App;
