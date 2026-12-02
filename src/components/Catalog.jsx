import { Component } from 'react';
import { Container, Button, ButtonGroup, Card, Col, Row, Form } from 'react-bootstrap';

import fantasy from '../data/fantasy.json';

const euro = new Intl.NumberFormat('it-IT', {
    style: 'currency',
    currency: 'EUR',
});

class Catalog extends Component {
    state = {
        order: "title",
        searchQuery: '',
        maxPrice: 'all',
    };

    render() {
        const testoCercato = this.state.searchQuery.toLowerCase().trim();
        //filtro per titolo
        const libriPerTitolo = fantasy.filter((book) => {
            const titoloLibro = book.title.toLowerCase();
            return titoloLibro.includes(testoCercato);
        });

        //per prezzo
        const libriFiltrati = libriPerTitolo.filter((book) => {
            if (this.state.maxPrice === 'all') {
                return true;
            } else {
                const prezzoMassimo = Number(this.state.maxPrice);
                return book.price <= prezzoMassimo;
            }
        });

        // ordine
        const filteredBooks = libriFiltrati.sort((a, b) => {
            if (this.state.order === 'title') {
                return a.title.localeCompare(b.title);
            } else if (this.state.order === 'asc') {
                return a.price - b.price;
            } else {
                return b.price - a.price;
            }
        });


        return (
            <Container className='mt-5'>

                <Row className='mb-3'>
                    <Col md={6}>
                        <Form.Group controlId="searchBook">
                            <Form.Label className="small">Cerca un libro</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Titolo..."
                                value={this.state.searchQuery}
                                onChange={(e) => this.setState({ searchQuery: e.target.value })} // aggiorna lo stato
                            />
                        </Form.Group>
                    </Col>

                    <Col md={6}>
                        <Form.Group controlId="filterPrice">
                            <Form.Label className="small">Prezzo massimo</Form.Label>
                            <Form.Select
                                value={this.state.maxPrice}
                                onChange={(e) => this.setState({ maxPrice: e.target.value })}
                            >
                                <option value="all">Tutti</option>
                                <option value="10">Fino a 10 €</option>
                                <option value="15">Fino a 15 €</option>
                                <option value="20">Fino a 20 €</option>
                            </Form.Select>
                        </Form.Group>
                    </Col>
                </Row>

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

                <p className="small mb-3">
                    {filteredBooks.length} libri trovati
                </p>

                <Row className='g-4'>
                    {filteredBooks.map((book) => (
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