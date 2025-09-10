import DashboardPage from "./components/Dashboard/DashboardPage";
import ContactsPage from "./components/Contacts/ContactsPage";
import EventsPage from "./components/Events/EventsPage";
import LocationsPage from "./components/LocationsPage/LocationsPage";
import AutomationsPage from "./components/Automations/AutomationsPage";
import SettingsPage from "./components/SettingsPage/SettingsPage";
import MessagesWidget from "./components/Messages/MessagesWidget";
import { Routes, Route } from "react-router-dom";
import Footer from "./components/Navegation/Footer";
import Navbar from "./components/Navegation/Navbar";

function App() {
  return (
   
      <div>
        <Navbar />
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/locations" element={<LocationsPage />} />
          <Route path="/automations" element={<AutomationsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
        <MessagesWidget />
        <Footer />
      </div>
  
  );
}

export default App;
