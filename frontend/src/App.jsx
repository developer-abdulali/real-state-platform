import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/home-page";
import Properties from "./pages/properties";
import PropertyDetails from "./pages/property-details";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/properties" element={<Properties />} />
      <Route path="/property/:id" element={<PropertyDetails />} />
    </Routes>
  );
};

export default App;
