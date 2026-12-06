let express = require('express');
let router = express.Router();

 // Check if the user is logged in
function requireLogin(req, res, next) {
  if (req.session && req.session.userId) {
    next();
  } else {
    res.redirect('/users/login');
  }
}

// Car model (car listings stored in MongoDB)
let Car = require('../models/car');

// Check if the Angular user is logged in
function requireApiLogin(req, res, next) {
  if (req.session && req.session.userId) {
    next();
  } else {
    res.status(401).json({ message: 'Login required' });
  }
}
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
router.get('/list_car', requireLogin, function(req, res, next) {
  res.render('list_car', { title: 'Sell Your Car' });
});

/* POST Sell Your Car - saves the new car to MongoDB (external code, cited in README) */

router.post('/list_car', requireLogin, async function(req, res, next) {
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
router.get('/buy_car', requireLogin, function(req, res) {
  res.render('buy_car', { title: 'Buy a Car' });
});

/* POST Buy Car form */
router.post('/buy_car', requireLogin, function(req, res) {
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

/* GET Edit Car page - shows the form filled with the car's details */
router.get('/edit_car/:id', requireLogin, async function(req, res, next) {
  try {
    let car = await Car.findById(req.params.id);   // :id from the URL
    if (!car) {
      return res.redirect('/');                    // car not found, go home
    }
    res.render('edit_car', { title: 'Edit Car', car: car });
  } catch (err) {
    next(err);
  }
});

/* POST Edit Car - saves the changes to MongoDB */
router.post('/edit_car/:id', requireLogin, async function(req, res, next) {
  try {
    await Car.findByIdAndUpdate(req.params.id, {
      make: req.body.make,
      model: req.body.model,
      year: parseInt(req.body.year),
      mileage: parseInt(req.body.mileage),
      price: parseFloat(req.body.price),
      condition: req.body.condition,
      location: req.body.location
    }, { runValidators: true });                   // still check the Car schema rules
    res.redirect('/');
  } catch (err) {
    next(err);
  }
});


/* POST Delete Car - requires login */
router.post('/delete_car/:id', requireLogin, async function(req, res, next) {
  try {
    await Car.findByIdAndDelete(req.params.id);
    res.redirect('/');
  } catch (err) {
    next(err);
  }
});

/* Angular API routes */

// GET all cars from MongoDB
router.get('/api/cars', async function(req, res, next) {
  try {
    let listings = await Car.find();
    res.json(listings);
  } catch (err) {
    next(err);
  }
});

// POST Sell Your Car - saves the new car to MongoDB
router.post('/api/list_car', requireApiLogin, async function(req, res, next) {
  try {
    let car = await Car.create({
      make: req.body.make,
      model: req.body.model,
      year: parseInt(req.body.year),
      mileage: parseInt(req.body.mileage),
      price: parseFloat(req.body.price),
      condition: req.body.condition,
      location: req.body.location
    });
    res.status(201).json(car);
  } catch (err) {
    next(err);
  }
});

// POST Buy Car form
router.post('/api/buy_car', requireApiLogin, function(req, res) {
  let buyer = {
    car: req.body.car,
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    message: req.body.message
  };

  console.log('New Buyer Inquiry:', buyer);

  res.json({ message: 'Thank you! Your car inquiry has been submitted.' });
});

// GET Edit Car - retrieves the car's current details
router.get('/api/edit_car/:id', requireApiLogin, async function(req, res, next) {
  try {
    let car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    res.json(car);
  } catch (err) {
    next(err);
  }
});

// POST Edit Car - saves the changes to MongoDB
router.post('/api/edit_car/:id', requireApiLogin, async function(req, res, next) {
  try {
    let car = await Car.findByIdAndUpdate(req.params.id, {
      make: req.body.make,
      model: req.body.model,
      year: parseInt(req.body.year),
      mileage: parseInt(req.body.mileage),
      price: parseFloat(req.body.price),
      condition: req.body.condition,
      location: req.body.location
    }, { runValidators: true, new: true });

    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    res.json(car);
  } catch (err) {
    next(err);
  }
});

// POST Delete Car - requires login
router.post('/api/delete_car/:id', requireApiLogin, async function(req, res, next) {
  try {
    let car = await Car.findByIdAndDelete(req.params.id);

    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    res.json({ message: 'Car deleted successfully' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;