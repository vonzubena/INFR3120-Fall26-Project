let express = require('express');
let router = express.Router();

// Car model (car listings stored in MongoDB)
let Car = require('../models/car');

// Show the home page with all cars from MongoDB
async function showHome(req, res, next) {
  try {
    let listings = await Car.find();   // get every car from the database
    res.render('index', { title: 'JAC Trades', listings: listings });
  } catch (err) {
    next(err);                         // show the error page if something fails
  }
}

/* GET home page */
router.get('/', showHome);
router.get('/home', showHome);

/* GET Sell Your Car page - shows the form */
router.get('/list_car', function(req, res, next) {
  res.render('list_car', { title: 'Sell Your Car' });
});

/* POST Sell Your Car - saves the new car to MongoDB (external code, cited in README) */
router.post('/list_car', async function(req, res, next) {
  try {
    await Car.create({
      make: req.body.make,
      model: req.body.model,
      year: parseInt(req.body.year),        // form values arrive as text,
      mileage: parseInt(req.body.mileage),  // so turn them into numbers
      price: parseFloat(req.body.price),
      condition: req.body.condition,
      location: req.body.location
    });
    res.redirect('/');                      // back to the home page to see the new car
  } catch (err) {
    next(err);
  }
});

/* GET About page */
router.get('/about', function(req, res, next) {
  res.render('about', { title: 'About' });
});

/* GET Products & Services page */
router.get('/product', function(req, res, next) {
  res.render('product', { title: 'Products&Services' });
});

/* GET Contact page */
router.get('/contact', function(req, res, next) {
  res.render('contact', { title: 'Contact' });
});

/* GET Buy Car page */
router.get('/buy_car', function(req, res) {
  res.render('buy_car', { title: 'Buy a Car' });
});

/* POST Buy Car form */
router.post('/buy_car', function(req, res) {
  let buyer = {
    car: req.body.car,
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    message: req.body.message
  };

  console.log('New Buyer Inquiry:', buyer);

  res.send('Thank you! Your car inquiry has been submitted.');
});

module.exports = router;