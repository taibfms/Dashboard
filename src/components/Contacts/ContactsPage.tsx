import { useState, useEffect } from "react";
import ContactForm from "./ContactForm";
import ContactList from "./ContactList";
import "./contacts.css"


export type Contact = {
  id: number;
  name: string;
  email: string;
  phone: string;
};

export default function ContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>(() => {
    const saved = localStorage.getItem("contacts");
    return saved ? JSON.parse(saved) : [];
  });

  const [editingContact, setEditingContact] = useState<Contact | null>(null);

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  const addOrEditContact = (contact: Contact) => {
    if (editingContact) {
      setContacts(contacts.map(c => (c.id === contact.id ? contact : c)));
      setEditingContact(null);
    } else {
      setContacts([...contacts, contact]);
    }
  };

  const handleEdit = (contact: Contact) => {
    setEditingContact(contact);
  };

  const handleDelete = (id: number) => {
    setContacts(contacts.filter(c => c.id !== id));
  };

  const cancelEdit = () => {
    setEditingContact(null);
  };

  return (
    <div className="contacts-page">
      <h2>Contacts</h2>
      <ContactForm addOrEdit={addOrEditContact} editingContact={editingContact} cancelEdit={cancelEdit} />
      <h3>Saved Contacts</h3>
      <ContactList contacts={contacts} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}
