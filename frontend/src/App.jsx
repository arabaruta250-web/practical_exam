
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useLocation } from "react-router-dom";

import Login from "./pages/Login";
import Car from "./pages/Car";
import Service from "./pages/Service";
import ServiceRecord from "./pages/ServiceRecord";
import Payment from "./pages/Payment";
import Nav from "./components/Nav";
import NotFound from "./pages/NotFound";
import Report from "./pages/Report";
import ProtectedRoutes from "./components/ProtectedRoutes";

const Layout = () => {
  const location = useLocation();

  return (
    <div className="bg-gray-800 w-full min-h-screen">
      {location.pathname !== "/" && <Nav />}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route element={<ProtectedRoutes />}>
          <Route path="/cars" element={<Car />} />
          <Route path="/services" element={<Service />} />
          <Route path="/servicerecords" element={<ServiceRecord />} />
          <Route path="/payments" element={<Payment />} />
          <Route path="/reports" element={<Report />} />
        </Route>
        <Route path="/*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <Layout />
    </Router>
  );
};

export default App;
