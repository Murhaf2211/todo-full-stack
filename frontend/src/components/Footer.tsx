import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Translation } from '../i18n';

const Footer: React.FC<{ t: Translation }> = ({ t }) => {
    return (
        <footer className="bg-dark text-light mt-auto py-3">
            <Container>
                <Row>
                    <Col className="text-center">
                        <p>© 2024 {t.appName}. {t.rights}</p>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
};

export default Footer;
