
import { type Automation } from "./types";
import "./automations.css"

type Props = {
  automations: Automation[];
  onEdit: (automation: Automation) => void;
  onDelete: (id: number) => void;
};

export default function AutomationList({ automations, onEdit, onDelete }: Props) {
  return (
    <ul className="automation-list">
      {automations.map(a => (
        <li key={a.id} className="automation-item">
          <div className="automation-info">
            <strong>{a.name}</strong> - {a.message} - Trigger: {a.trigger}
          </div>
          <div className="automation-item-buttons">
            <button className="automation-edit" onClick={() => onEdit(a)}>Edit</button>
            <button className="automation-delete" onClick={() => onDelete(a.id)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
