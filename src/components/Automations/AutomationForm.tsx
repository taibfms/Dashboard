import React, { useState, useEffect } from "react";
import { type Automation } from "./types";
import "./automations.css"

type Props = {
  addAutomation: (automation: Automation) => void;
  updateAutomation: (automation: Automation) => void;
  editingAutomation?: Automation | null;
  cancelEdit: () => void;
};

export default function AutomationForm({
  addAutomation,
  updateAutomation,
  editingAutomation,
  cancelEdit
}: Props) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [trigger, setTrigger] = useState("");

  useEffect(() => {
    if (editingAutomation) {
      setName(editingAutomation.name);
      setMessage(editingAutomation.message);
      setTrigger(editingAutomation.trigger);
    }
  }, [editingAutomation]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newAutomation: Automation = {
      id: editingAutomation ? editingAutomation.id : Date.now(),
      name,
      message,
      trigger
    };
    if (editingAutomation) updateAutomation(newAutomation);
    else addAutomation(newAutomation);

    setName("");
    setMessage("");
    setTrigger("");
  };

  return (
    <form className="automation-form" onSubmit={handleSubmit}>
      <input
        className="automation-input"
        placeholder="Automation name"
        value={name}
        onChange={e => setName(e.target.value)}
        required
      />
      <input
        className="automation-input"
        placeholder="Message template"
        value={message}
        onChange={e => setMessage(e.target.value)}
        required
      />
      <input
        className="automation-input"
        placeholder="Trigger"
        value={trigger}
        onChange={e => setTrigger(e.target.value)}
        required
      />
      <div className="automation-buttons">
        <button className="automation-submit" type="submit">{editingAutomation ? "Update" : "Add"}</button>
        {editingAutomation && <button className="automation-cancel" type="button" onClick={cancelEdit}>Cancel</button>}
      </div>
    </form>
  );
}
