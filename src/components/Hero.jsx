import { Container } from 'react-bootstrap';

const Hero = () => {
    return (
        <div className="bg-light text-dark p-5 mb-0 text-center">
            <Container>
                <h1 className="display-5 fw-bold">Benvenuti in EpiBooks!</h1>
                <p className="lead text-muted">Il catalogo dei libri fantasy</p>
            </Container>
        </div>
    );
};

export default Hero;