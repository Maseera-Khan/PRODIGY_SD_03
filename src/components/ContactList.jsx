import { useState } from 'react';
import { useContacts } from '../context/ContactContext';

const ContactList = () => {
    const { contacts, deleteContact, setCurrentContact } = useContacts();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredContacts = contacts.filter(contact => {
        const term = searchTerm.toLowerCase();
        return (
            contact.name.toLowerCase().includes(term) ||
            contact.phone.includes(term) ||
            contact.email.toLowerCase().includes(term)
        );
    });

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 style={{ margin: 0, textShadow: '0 2px 4px var(--shadow-color)' }}>
                    Your Contacts <span style={{ fontSize: '0.8em', opacity: 0.7, fontWeight: 'normal' }}>({contacts.length})</span>
                </h2>
            </div>

            {contacts.length > 0 && (
                <div className="search-container">
                    <span className="search-icon">🔍</span>
                    <input
                        type="text"
                        placeholder="Search by name, phone, or email..."
                        className="search-input"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            )}

            {contacts.length === 0 ? (
                <div className="glass-panel empty-state">
                    <h3>No Contacts Found</h3>
                    <p>Start by adding a new contact using the form.</p>
                </div>
            ) : filteredContacts.length === 0 ? (
                <div className="glass-panel empty-state">
                    <h3>No Matching Contacts</h3>
                    <p>Try a different search term.</p>
                </div>
            ) : (
                <div className="contact-grid">
                    {filteredContacts.map(contact => (
                        <div key={contact.id} className="glass-panel contact-card">
                            <div className="contact-info">
                                <h3>{contact.name}</h3>
                                <div className="contact-detail">
                                    <span>📞</span> {contact.phone}
                                </div>
                                <div className="contact-detail">
                                    <span>✉️</span> {contact.email}
                                </div>
                            </div>
                            <div className="contact-actions">
                                <button
                                    onClick={() => setCurrentContact(contact)}
                                    className="btn btn-sm btn-edit"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => deleteContact(contact.id)}
                                    className="btn btn-sm btn-delete"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ContactList;
