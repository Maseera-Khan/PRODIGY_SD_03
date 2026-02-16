import { useState, useEffect } from 'react';
import { useContacts } from '../context/ContactContext';

const ContactForm = () => {
    const { addContact, updateContact, currentContact, clearCurrentContact } = useContacts();

    const [contact, setContact] = useState({
        name: '',
        phone: '',
        email: ''
    });

    useEffect(() => {
        if (currentContact) {
            setContact(currentContact);
        } else {
            setContact({ name: '', phone: '', email: '' });
        }
    }, [currentContact]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setContact(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (currentContact) {
            updateContact(currentContact.id, contact);
        } else {
            addContact(contact);
        }
        setContact({ name: '', phone: '', email: '' });
    };

    const handleClear = () => {
        clearCurrentContact();
        setContact({ name: '', phone: '', email: '' });
    };

    return (
        <div className="glass-panel">
            <h2 style={{ marginTop: 0, marginBottom: '1.5rem', color: 'var(--primary-color)' }}>
                {currentContact ? 'Edit Contact' : 'Add New Contact'}
            </h2>
            <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        className="form-input"
                        value={contact.name}
                        onChange={handleChange}
                        placeholder="e.g. John Doe"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className="form-input"
                        value={contact.phone}
                        onChange={handleChange}
                        placeholder="e.g. +1 234 567 890"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        className="form-input"
                        value={contact.email}
                        onChange={handleChange}
                        placeholder="e.g. john@example.com"
                        required
                    />
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                    <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                        {currentContact ? 'Update Contact' : 'Add Contact'}
                    </button>

                    {currentContact && (
                        <button
                            type="button"
                            onClick={handleClear}
                            className="btn"
                            style={{ background: 'rgba(255,255,255,0.1)', color: 'var(--text-color)' }}
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default ContactForm;
