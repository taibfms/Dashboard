import { useState } from "react";
import { useAutomations } from "./useAutomation";
import { type Automation } from "./types";
import AutomationForm from "./AutomationForm";
import AutomationList from "./AutomationList";
import "./automations.css";

export default function AutomationsPage() {
  const { automations, addAutomation, updateAutomation, deleteAutomation } =
    useAutomations();
  const [editingAutomation, setEditingAutomation] =
    useState<Automation | null>(null);
  const [triggerTest, setTriggerTest] = useState("");

  const simulateTrigger = () => {
    const matches = automations.filter((a) => a.trigger === triggerTest);

    if (matches.length > 0) {
      matches.forEach((m) => alert(m.message)); // dispara alert com cada mensagem
    } else {
      alert(`No automation found for trigger "${triggerTest}"`);
    }

    setTriggerTest("");
  };

  return (
    <div className="automations-page">
      <h2 className="automations-title">Automations</h2>
      <AutomationForm
        addAutomation={addAutomation}
        updateAutomation={updateAutomation}
        editingAutomation={editingAutomation}
        cancelEdit={() => setEditingAutomation(null)}
      />

      <h3 className="automations-subtitle">Saved Automations</h3>
      <AutomationList
        automations={automations}
        onEdit={(a) => setEditingAutomation(a)}
        onDelete={deleteAutomation}
      />

      <h3 className="automations-subtitle">Test Trigger</h3>
      <div className="trigger-test">
        <input
          className="trigger-input"
          placeholder="Enter trigger to test"
          value={triggerTest}
          onChange={(e) => setTriggerTest(e.target.value)}
        />
        <button className="trigger-button" onClick={simulateTrigger}>
          Fire
        </button>
      </div>
    </div>
  );
}
