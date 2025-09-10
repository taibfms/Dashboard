import SubscriptionForm from "./SubscriptionForm";
import SubscriptionList from "./SubscriptionList";
import { useLocalStorage } from "./useLocalStorage";
import "./settings.css"

type Plan = { name: string; status: "Active" | "Inactive" };

export default function SettingsPage() {
  const [plans, setPlans] = useLocalStorage<Plan[]>("plans", [
    { name: "Basic", status: "Active" },
    { name: "Premium", status: "Inactive" },
  ]);
  const [credits, setCredits] = useLocalStorage<number>("credits", 100);

  const addPlan = (plan: Plan) => setPlans([...plans, plan]);

  const changePlan = (index: number) =>
    setPlans(plans.map((p, i) => ({ ...p, status: i === index ? "Active" : "Inactive" })));

  const deletePlan = (index: number) => {
    const planToDelete = plans[index];
    if (planToDelete.name !== "Basic" && planToDelete.name !== "Premium") {
      setPlans(plans.filter((_, i) => i !== index));
    }
  };

  const useCredit = () => setCredits(Math.max(credits - 1, 0));

  return (
    <div className="settings-page">
      <h2 className="settings-title">Subscription Plans</h2>
      <SubscriptionForm addPlan={addPlan} />
      <SubscriptionList plans={plans} changePlan={changePlan} deletePlan={deletePlan} />

      <h2 className="settings-subtitle">AI Credits: {credits}</h2>
      <button className="settings-button" onClick={useCredit}>
        Use Credit
      </button>
    </div>
  );
}
