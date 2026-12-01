import { Container, Row, Col } from 'react-bootstrap';
import Navigation from './Navigation';

const Header = () => {
    return (
        <header className='bg-dark text-light'>
            <Navigation />
        </header>
    );
};

export default Header;