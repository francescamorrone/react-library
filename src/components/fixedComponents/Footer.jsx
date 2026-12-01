import { Container } from 'react-bootstrap';

const currentYear = new Date().getFullYear();

const Footer = () => {
    return (
        <>
            <Container
                fluid
                as="footer"
                className='bg-dark text-light text-center py-3 mt-4'>
                    <p className='mb-0'>
                        <span className='fw-bold'>EPICODE</span> - &copy; {currentYear}
                    </p>

            </Container>
        </>
    )
}

export default Footer;