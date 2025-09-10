import { useState, useEffect } from "react";
import type { Contact } from "./ContactsPage";
import "./contacts.css"


type Props = {
    addOrEdit: (contact: Contact) => void;
    editingContact?: Contact | null;
    cancelEdit: () => void;
};

export default function ContactForm({ addOrEdit, editingContact, cancelEdit}: Props) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");

    useEffect(() => {
        if (editingContact) {
            setName(editingContact.name);
            setEmail(editingContact.email);
            setPhone(editingContact.phone);
        }
    }, [editingContact]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newContact: Contact = {
            id: editingContact ? editingContact.id : Date.now(),
            name,
            email,
            phone,
        };
        addOrEdit(newContact);
        setName("");
        setEmail("");
        setPhone("");
    };

    return (
        <form className="contact-form" onSubmit={handleSubmit}>
    <input
        className="contact-input"
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
        required
    />
    <input
        className="contact-input"
        placeholder="Email"
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
    />
    <input
        className="contact-input"
        placeholder="Phone"
        type="tel"
        value={phone}
        onChange={e => setPhone(e.target.value)}
        required
    />
    <div className="contact-buttons">
        <button className="contact-submit" type="submit">{editingContact ? "Update" : "Add"}</button>
        {editingContact && <button className="contact-cancel" type="button" onClick={cancelEdit}>Cancel</button>}
    </div>
</form>


    );
    }