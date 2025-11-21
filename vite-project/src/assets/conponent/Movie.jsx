

import React, { Component } from "react";
import { Card, Row, Col } from "react-bootstrap";

class Movie extends Component {
    state = {
        starWarsMovies: [],     
        harryPotterMovies: [], 
        marvelMovies: []        
    };

    
    fetchStarWarsMovies = () => {
        fetch('http://www.omdbapi.com/?apikey=38fc9dd2&s=Star+Wars')
            .then((resp) => {
                if (resp.ok) {
                    return resp.json();
                } else {
                    throw new Error("Errore nel recupero dei film di Star Wars");
                }
            })
            .then((data) => {
                console.log("Risposta JSON Star Wars", data);
                if (data.Search) {
                    this.setState({
                        starWarsMovies: data.Search 
                    });
                }
            })
            .catch((e) => {
                console.log("Errore:", e);
            });
    };

    
    fetchHarryPotterMovies = () => {
        fetch('http://www.omdbapi.com/?apikey=38fc9dd2&s=Harry+Potter')
            .then((resp) => {
                if (resp.ok) {
                    return resp.json();
                } else {
                    throw new Error("Errore nel recupero dei film di Harry Potter");
                }
            })
            .then((data) => {
                console.log("Risposta JSON Harry Potter", data);
                if (data.Search) {
                    this.setState({
                        harryPotterMovies: data.Search 
                    });
                }
            })
            .catch((e) => {
                console.log("Errore:", e);
            });
    };

    
    fetchMarvelMovies = () => {
        fetch('http://www.omdbapi.com/?apikey=38fc9dd2&s=Marvel')
            .then((resp) => {
                if (resp.ok) {
                    return resp.json();
                } else {
                    throw new Error("Errore nel recupero dei film Marvel");
                }
            })
            .then((data) => {
                console.log("Risposta JSON Marvel", data);
                if (data.Search) {
                    this.setState({
                        marvelMovies: data.Search 
                    });
                }
            })
            .catch((e) => {
                console.log("Errore:", e);
            });
    };

    
    componentDidMount() {
        this.fetchStarWarsMovies();     
        this.fetchHarryPotterMovies();   
        this.fetchMarvelMovies();       
    }

    render() {
        return (
            <div>
                
                <h2>Star Wars Movies</h2>
                {this.state.starWarsMovies.length > 0 ? (
                    <Row>
                        {this.state.starWarsMovies.map((movie) => (
                            <Col key={movie.imdbID} sm={12} md={4} lg={3}>
                                <Card>
                                    <Card.Img variant="top" src={movie.Poster} />
                                    <Card.Body>
                                        <Card.Title>{movie.Title}</Card.Title>
                                        <Card.Text>{movie.Year}</Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                ) : (
                
                )}

                
                <h2>Harry Potter Movies</h2>
                {this.state.harryPotterMovies.length > 0 ? (
                    <Row>
                        {this.state.harryPotterMovies.map((movie) => (
                            <Col key={movie.imdbID} sm={12} md={4} lg={3}>
                                <Card>
                                    <Card.Img variant="top" src={movie.Poster} />
                                    <Card.Body>
                                        <Card.Title>{movie.Title}</Card.Title>
                                        <Card.Text>{movie.Year}</Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                ) : (
                  
                )}

               
                <h2>Marvel Movies</h2>
                {this.state.marvelMovies.length > 0 ? (
                    <Row>
                        {this.state.marvelMovies.map((movie) => (
                            <Col key={movie.imdbID} sm={12} md={4} lg={3}>
                                <Card>
                                    <Card.Img variant="top" src={movie.Poster} />
                                    <Card.Body>
                                        <Card.Title>{movie.Title}</Card.Title>
                                        <Card.Text>{movie.Year}</Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                ) : (
                 
                )}
            </div>
        );
    }
}

export default Movie;
