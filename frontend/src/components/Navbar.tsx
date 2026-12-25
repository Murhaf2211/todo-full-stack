import React from 'react';
import { Navbar, Container, Nav, ButtonGroup, Button } from 'react-bootstrap';
import { Language, Translation } from '../i18n';

interface Props {
    t: Translation;
    language: Language;
    onLanguageChange: (language: Language) => void;
}

const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'de', label: 'DE' },
    { code: 'ar', label: 'AR' },
];

const AppNavbar: React.FC<Props> = ({ t, language, onLanguageChange }) => {
    return (
        <Navbar bg="dark" variant="dark" expand="lg">
            <Container>
                <Navbar.Brand href="#home">{t.appName}</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link href="#home">{t.home}</Nav.Link>
                        <Nav.Link href="#todos">{t.todos}</Nav.Link>
                    </Nav>
                    <ButtonGroup aria-label="Language">
                        {languages.map(({ code, label }) => (
                            <Button
                                key={code}
                                size="sm"
                                variant={language === code ? 'light' : 'outline-light'}
                                onClick={() => onLanguageChange(code)}
                            >
                                {label}
                            </Button>
                        ))}
                    </ButtonGroup>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default AppNavbar;
