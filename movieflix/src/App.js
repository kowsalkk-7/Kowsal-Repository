import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import moviesData from './data/movies';

const App = () => {
  const [genre, setGenre] = useState('');
  const [sort, setSort] = useState('');

  const filteredMovies = moviesData
    .filter((movie) => (genre ? movie.genre === genre : true))
    .sort((a, b) => {
      if (sort === 'rating') return b.rating - a.rating;
      if (sort === 'title') return a.title.localeCompare(b.title);
      return 0;
    });

  return (
    <Container fluid className="mt-4">
      <h1 className="mb-4">🎬 MOVIEFLIX</h1>

<Row className="mb-4 px-4 justify-content-between align-items-center filter-sort-row">
  <Col xs={12} md={6} lg={4} className="mb-2">
    <Form.Label className="text-light">🎯 Filter by Genre</Form.Label>
    <Form.Select
      value={genre}
      onChange={(e) => setGenre(e.target.value)}
      className="custom-select"
    >
      <option value="">All Genres</option>
      <option value="Action">Action</option>
      <option value="Sci-Fi">Sci-Fi</option>
      <option value="Crime">Crime</option>
      <option value="Drama">Drama</option>
      <option value="Romance">Romance</option>
    </Form.Select>
  </Col>
  <Col xs={12} md={6} lg={4} className="mb-2">
    <Form.Label className="text-light">📊 Sort Movies</Form.Label>
    <Form.Select
      value={sort}
      onChange={(e) => setSort(e.target.value)}
      className="custom-select"
    >
      <option value="">Sort by</option>
      <option value="title">Title (A-Z)</option>
      <option value="rating">Rating (High to Low)</option>
    </Form.Select>
  </Col>
</Row>

      <Row className="px-4">
        {filteredMovies.map((movie) => (
        <Col key={movie.id} xs={12} sm={6} md={4} lg={3} className="mb-4 d-flex justify-content-center custom-col">
            <Card className="movie-card">
              <Card.Img variant="top" src={movie.image} alt={movie.title} />
              <Card.Body>
                <h5 className="movie-title">{movie.title}</h5>
                <p className="movie-info">
                  <span>{movie.genre}</span> | <span>⭐ {movie.rating}</span>
                </p>
                <Button variant="danger" size="sm" className="watch-btn">
                  ▶ Watch Now
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default App;
