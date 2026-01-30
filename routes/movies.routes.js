const express = require('express');
const Movie = require('../models/Movie');

const router = express.Router();

/* GET todas las películas */
router.get('/', async (req, res) => {
  try {
    const movies = await Movie.find();
    res.status(200).json(movies);
  } catch (error) {
    res.status(500).json(error);
  }
});

/* GET por ID */
router.get('/id/:id', async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    res.status(200).json(movie);
  } catch (error) {
    res.status(404).json('Movie not found');
  }
});

/* GET por título */
router.get('/title/:title', async (req, res) => {
  try {
    const movies = await Movie.find({ title: req.params.title });
    res.status(200).json(movies);
  } catch (error) {
    res.status(500).json(error);
  }
});

/* GET por género */
router.get('/genre/:genre', async (req, res) => {
  try {
    const movies = await Movie.find({ genre: req.params.genre });
    res.status(200).json(movies);
  } catch (error) {
    res.status(500).json(error);
  }
});

/* GET desde año */
router.get('/year/:year', async (req, res) => {
  try {
    const movies = await Movie.find({ year: { $gt: req.params.year } });
    res.status(200).json(movies);
  } catch (error) {
    res.status(500).json(error);
  }
});

// POST - Crear una nueva película
router.post('/', async (req, res) => {
  try {
    const newMovie = new Movie(req.body);
    const createdMovie = await newMovie.save();
    res.status(201).json(createdMovie);
  } catch (error) {
    res.status(400).json(error);
  }
});

// PUT - Modificar una película
router.put('/:id', async (req, res) => {
  try {
    const updatedMovie = await Movie.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.status(200).json(updatedMovie);
  } catch (error) {
    res.status(400).json(error);
  }
});

// DELETE - Eliminar una película
router.delete('/:id', async (req, res) => {
  try {
    await Movie.findByIdAndDelete(req.params.id);
    res.status(200).json('Movie deleted');
  } catch (error) {
    res.status(400).json(error);
  }
});

module.exports = router;
 
