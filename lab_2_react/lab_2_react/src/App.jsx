import { useState, useEffect } from 'react';
import Header from './components/Header';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Qualities from './components/Qualities';
import Footer from './components/Footer';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';
import './App.css';

function App() {
    const [theme, setTheme] = useState(() => {
        const hour = new Date().getHours();

        return hour >= 7 && hour < 21
            ? 'light'
            : 'dark';
    });

    useEffect(() => {
        document.body.classList.toggle(
            'dark-mode',
            theme === 'dark'
        );
    }, [theme]);

    function toggleTheme() {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    }

    return (
        <div>
            <button
                className="theme-button"
                onClick={toggleTheme}
            >
                {theme === 'light'
                    ? '🌙 Темна тема'
                    : '☀️ Світла тема'}
            </button>

            <Header />
            <About />
            <Skills />
            <Experience />
            <Qualities />
            <Reviews />
            <Footer />
            <ContactForm />
        </div>
    );
}

export default App;