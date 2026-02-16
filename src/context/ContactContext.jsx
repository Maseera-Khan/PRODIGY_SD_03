import { createContext, useState, useEffect, useContext } from 'react';

const ContactContext = createContext();

export const useContacts = () => useContext(ContactContext);

export const ContactProvider = ({ children }) => {
    const [contacts, setContacts] = useState(() => {
        const savedContacts = localStorage.getItem('contacts');
        return savedContacts ? JSON.parse(savedContacts) : [];
    });

    const [currentContact, setCurrentContact] = useState(null);

    useEffect(() => {
        localStorage.setItem('contacts', JSON.stringify(contacts));
    }, [contacts]);

    const addContact = (contact) => {
        setContacts(prev => [...prev, { ...contact, id: Date.now().toString() }]);
    };

    const updateContact = (id, updatedContact) => {
        setContacts(prev => prev.map(contact => (contact.id === id ? { ...contact, ...updatedContact, id } : contact)));
        setCurrentContact(null);
    };

    const deleteContact = (id) => {
        setContacts(prev => prev.filter(contact => contact.id !== id));
        if (currentContact && currentContact.id === id) {
            setCurrentContact(null);
        }
    };

    const clearCurrentContact = () => {
        setCurrentContact(null);
    };

    return (
        <ContactContext.Provider value={{
            contacts,
            addContact,
            updateContact,
            deleteContact,
            currentContact,
            setCurrentContact,
            clearCurrentContact
        }}>
            {children}
        </ContactContext.Provider>
    );
};
