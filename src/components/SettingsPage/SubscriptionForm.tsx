import { useState } from "react";
import "./settings.css"

type Plan = { name: string; status: "Active" | "Inactive" };

export default function SubscriptionForm({ addPlan }: { addPlan: (plan: Plan) => void }) {
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addPlan({ name, status: "Inactive" });
    setName("");
  };

  return (
    <form onSubmit={handleSubmit} className="subscription-form">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Plan name"
        required
        className="subscription-input"
      />
      <button type="submit" className="subscription-button">
        Add Plan
      </button>
    </form>
  );
}
