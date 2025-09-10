import type { Contact } from "./ContactsPage";
import "./contacts.css"

type Props = {
  contacts: Contact[];
  onEdit: (contact: Contact) => void;
  onDelete: (id: number) => void;
};

export default function ContactList({ contacts, onEdit, onDelete }: Props) {
  return (
    <ul className="contact-list">
      {contacts.map(c => (
        <li key={c.id} className="contact-item">
          <span>{c.name} - {c.email} - {c.phone}</span>
          <div className="contact-item-buttons">
            <button className="contact-edit" onClick={() => onEdit(c)}>Edit</button>
            <button className="contact-delete" onClick={() => onDelete(c.id)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>

  )
}