// API routes for the Angular frontend (send JSON instead of EJS pages)
let express = require('express');
let router = express.Router();

// Car model (car listings stored in MongoDB)
let Car = require('../models/car');

// Only allow logged-in users (sends JSON instead of redirecting)
function requireLogin(req, res, next) {
  if (req.session && req.session.userId) {
    next();
  } else {
    res.status(401).json({ message: 'Please log in first.' });
  }
}

// Turn the form data into a car object (numbers arrive as text)
function carFromBody(body) {
  return {
    make: body.make,
    model: body.model,
    year: parseInt(body.year),
    mileage: parseInt(body.mileage),
    price: parseFloat(body.price),
    condition: body.condition,
    location: body.location
  };
}

/* GET /api/cars - all cars */
router.get('/cars', async function(req, res, next) {
  try {
    let cars = await Car.find();
    res.json(cars);
  } catch (err) {
    next(err);
  }
});

/* POST /api/list_car - save a new car */
router.post('/list_car', async function(req, res, next) {
  try {
    let car = await Car.create(carFromBody(req.body));
    res.status(201).json(car);
  } catch (err) {
    next(err);
  }
});

/* POST /api/buy_car - buyer inquiry */
router.post('/buy_car', function(req, res) {
  console.log('New Buyer Inquiry:', req.body);
  res.json({ message: 'Thank you! Your car inquiry has been submitted.' });
});

/* GET /api/edit_car/:id - one car's details (login required) */
router.get('/edit_car/:id', requireLogin, async function(req, res, next) {
  try {
    let car = await Car.findById(req.params.id);
    if (!car) {
      return res.status(404).json({ message: 'Car not found.' });
    }
    res.json(car);
  } catch (err) {
    next(err);
  }
});

/* POST /api/edit_car/:id - save changes (login required) */
router.post('/edit_car/:id', requireLogin, async function(req, res, next) {
  try {
    let car = await Car.findByIdAndUpdate(req.params.id, carFromBody(req.body),
      { runValidators: true, new: true });   // check schema rules, return the updated car
    if (!car) {
      return res.status(404).json({ message: 'Car not found.' });
    }
    res.json(car);
  } catch (err) {
    next(err);
  }
});

/* POST /api/delete_car/:id - delete a car (login required) */
router.post('/delete_car/:id', requireLogin, async function(req, res, next) {
  try {
    let car = await Car.findByIdAndDelete(req.params.id);
    if (!car) {
      return res.status(404).json({ message: 'Car not found.' });
    }
    res.json({ message: 'Car deleted.' });
  } catch (err) {
    next(err);
  }
});

// Send API errors as JSON (bad data or bad id = 400, anything else = 500)
router.use(function(err, req, res, next) {
  let badRequest = err.name === 'ValidationError' || err.name === 'CastError';
  res.status(badRequest ? 400 : 500).json({ message: err.message });
});

module.exports = router;