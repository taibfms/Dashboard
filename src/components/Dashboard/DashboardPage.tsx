import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./dashboard.css";

type DashboardCardProps = {
  title: string;
  value: number | string;
  description?: string;
  link?: string;
};

function DashboardCard({ title, value, description, link }: DashboardCardProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (link) navigate(link);
  };

  return (
    <div
      className="dashboard-card"
      onClick={handleClick}
      style={{ cursor: link ? "pointer" : "default" }}
    >
      <h3 className="card-title">{title}</h3>
      <p className="card-value">{value}</p>
      {description && <small className="card-description">{description}</small>}
    </div>
  );
}

export default function DashboardPage() {
  const [totalPlans, setTotalPlans] = useState(0);
  const [aiCredits, setAiCredits] = useState(0);
  const [totalContacts, setTotalContacts] = useState(0);
  const [upcomingEvents, setUpcomingEvents] = useState(0);
  const [totalAutomations, setTotalAutomations] = useState(0);

  useEffect(() => {
    const savedPlans = localStorage.getItem("plans");
    const plansArray = savedPlans ? JSON.parse(savedPlans) : [];
    setTotalPlans(plansArray.length);

    const savedCredits = localStorage.getItem("credits");
    setAiCredits(savedCredits ? Number(savedCredits) : 0);

    const savedContacts = localStorage.getItem("contacts");
    const contactsArray = savedContacts ? JSON.parse(savedContacts) : [];
    setTotalContacts(contactsArray.length);

    const savedEvents = localStorage.getItem("events");
    const eventsArray = savedEvents ? JSON.parse(savedEvents) : [];
    setUpcomingEvents(eventsArray.length);

    const savedAutomations = localStorage.getItem("automations");
    const automationsArray = savedAutomations ? JSON.parse(savedAutomations) : [];
    setTotalAutomations(automationsArray.length);
  }, []);

  return (
    <div className="dashboard-page">
      <h1>Dashboard Overview</h1>
      <div className="dashboard-overview">
        <DashboardCard
          title="Subscription Plans"
          value={totalPlans}
          description="Active user plans"
          link="/settings"
        />
        <DashboardCard
          title="AI Credits"
          value={aiCredits}
          description="Credits available for AI messages"
        />
        <DashboardCard
          title="Contacts"
          value={totalContacts}
          description="Saved user profiles"
          link="/contacts"
        />
        <DashboardCard
          title="Upcoming Events"
          value={upcomingEvents}
          description="Events you have scheduled"
          link="/events"
        />
        <DashboardCard
          title="Automations"
          value={totalAutomations}
          description="Message templates created"
          link="/automations"
        />
      </div>
    </div>
  );
}
