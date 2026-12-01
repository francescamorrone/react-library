import { Component } from 'react';
import { Container, Button, ButtonGroup, Card, Col, Row } from 'react-bootstrap';

import fantasy from '../data/fantasy.json';

const euro = new Intl.NumberFormat('it-IT', {
    style: 'currency',
    currency: 'EUR',
});

class Catalog extends Component {
    state = {
        order: "title"
    };

    render() {

        //logica ordinamento libri
        const sortedBooks = [...fantasy].sort((a, b) => {
            if (this.state.order === 'title') {
                return a.title.localeCompare(b.title);
            } else if (this.state.order === 'asc') {
                return a.price - b.price;
            } else {
                return b.price - a.price;
            }
        })

        return (
            <Container className='mt-5'>

                <ButtonGroup className='mb-4'>

                    <Button
                        variant={this.state.order === 'title' ? 'dark' : 'outline-dark'}
                        onClick={() => this.setState({ order: 'title' })}
                    >
                        Titolo
                    </Button>

                    <Button
                        variant={this.state.order === 'asc' ? 'dark' : 'outline-dark'}
                        onClick={() => this.setState({ order: 'asc' })}
                    >
                        Prezzo &uarr;
                    </Button>

                    <Button
                        variant={this.state.order === 'desc' ? 'dark' : 'outline-dark'}
                        onClick={() => this.setState({ order: 'desc' })}
                    >
                        Prezzo &darr;
                    </Button>

                </ButtonGroup>

                <Row className='g-4'>
                    {sortedBooks.map((book) => (
                        <Col sm={12} md={6} lg={4} xl={3} key={book.asin}>
                            <Card className='h-100 shadow-sm'>

                                <Card.Img
                                    variant="top"
                                    src={book.img}
                                    alt={book.title}
                                    style={{ height: '350px', objectFit: 'cover' }}
                                />

                                <Card.Body className="d-flex flex-column">
                                    <Card.Title className="fs-6">{book.title}</Card.Title>
                                    <Card.Text className="mt-auto fw-bold mb-0">
                                        {euro.format(book.price)}
                                    </Card.Text>
                                </Card.Body>
                                
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        )
    }

}

export default Catalog;