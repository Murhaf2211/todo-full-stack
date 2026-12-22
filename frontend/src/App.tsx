// src/App.tsx
import React, { useEffect, useState } from 'react';
import TodoList from './components/Todolist';
import AppNavbar from './components/Navbar';
import Footer from './components/Footer';
import { Container } from 'react-bootstrap';
import { Language, translations } from './i18n';

const App: React.FC = () => {
    const [language, setLanguage] = useState<Language>(() => {
        const saved = localStorage.getItem('language');
        return saved === 'de' || saved === 'ar' ? saved : 'en';
    });
    const t = translations[language];

    useEffect(() => {
        localStorage.setItem('language', language);
        document.documentElement.lang = language;
        document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    }, [language]);

    return (
        <div className="d-flex flex-column min-vh-100">
            <AppNavbar t={t} language={language} onLanguageChange={setLanguage} />
            <Container className="flex-grow-1">
                <TodoList t={t} />
            </Container>
            <Footer t={t} />
        </div>
    );
};

export default App;
