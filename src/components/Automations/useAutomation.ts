import { useState, useEffect } from "react";
import type { Automation } from "./types";

export function useAutomations() {
  const [automations, setAutomations] = useState<Automation[]>(() => {
    const saved = localStorage.getItem("automations");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("automations", JSON.stringify(automations));
  }, [automations]);

  const addAutomation = (automation: Automation) => {
    setAutomations(prev => [...prev, automation]);
  };

  const updateAutomation = (automation: Automation) => {
    setAutomations(prev =>
      prev.map(a => (a.id === automation.id ? automation : a))
    );
  };

  const deleteAutomation = (id: number) => {
    setAutomations(prev => prev.filter(a => a.id !== id));
  };

  return { automations, addAutomation, updateAutomation, deleteAutomation };
}
