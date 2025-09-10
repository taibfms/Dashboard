import "./settings.css"

type Plan = { name: string; status: "Active" | "Inactive" };

type Props = {
  plans: Plan[];
  changePlan: (index: number) => void;
  deletePlan: (index: number) => void;
};

export default function SubscriptionList({ plans, changePlan, deletePlan }: Props) {
  return (
 <ul className="subscription-list">
      {plans.map((plan, index) => (
        <li
          key={index}
          className={`subscription-item ${
            plan.status === "Active" ? "active" : "inactive"
          }`}
        >
          <span>{plan.name} - {plan.status}</span>
          <div className="subscription-actions">
            <button className="subscription-button" onClick={() => changePlan(index)}>
              Activate
            </button>
            <button
              className="subscription-button delete"
              onClick={() => deletePlan(index)}
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
