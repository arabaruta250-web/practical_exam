
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Car from "./pages/Car";
import Service from "./pages/Service";
import ServiceRecord from "./pages/ServiceRecord";
import Login from "./pages/login";
import Report from "./pages/Report";
import Nav from "./pages/Nav";
import NotFound from "./pages/NotFound";
import Payment from "./pages/Payment";
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Nav />} />
        <Route path="/car" element={<Car />} />
        <Route path="/service" element={<Service />} />
        <Route path="/serviceRecord" element={<ServiceRecord />} />
        <Route path="/report" element={<Report />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};

export default App;