import { ContactProvider } from './context/ContactContext';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';

function App() {
  return (
    <ContactProvider>
      <div className="app-container">
        <header className="app-header">
          <div className="logo-container">
            <svg className="app-logo-icon" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="40" height="40" rx="12" fill="url(#logo-gradient)" />
              <path d="M20 12C16.6863 12 14 14.6863 14 18C14 21.3137 16.6863 24 20 24C23.3137 24 26 21.3137 26 18C26 14.6863 23.3137 12 20 12ZM20 26C15.5817 26 12 29.5817 12 34V35H28V34C28 29.5817 24.4183 26 20 26Z" fill="white" fillOpacity="0.9" />
              <defs>
                <linearGradient id="logo-gradient" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#3b82f6" />
                  <stop offset="1" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </svg>
            <h1>Contact Management System</h1>
          </div>
        </header>
        <main className="app-main">
          <section className="form-section">
            <ContactForm />
          </section>
          <section className="list-section">
            <ContactList />
          </section>
        </main>
      </div>
    </ContactProvider>
  );
}

export default App;
