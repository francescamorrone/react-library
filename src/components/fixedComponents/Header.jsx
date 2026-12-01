import { Container, Row, Col } from 'react-bootstrap';
import Navigation from './Navigation';

const Header = () => {
    return (
        <header className='bg-dark text-light mb-4'>
            <Navigation />

            <div className="bg-light p-5 mb-4 text-center">
                <Container className='text-muted'>
                    <h1 className="display-5 fw-bold">Benvenuti in EpiBooks!</h1>
                    <p>
                        Il catalogo dei libri fantasy
                    </p>
                </Container>
            </div>

        </header>
    );
};

export default Header;