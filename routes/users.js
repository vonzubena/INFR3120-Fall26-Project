let express = require('express');
let router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});
let User = require('../models/user');
let bcrypt = require('bcryptjs');

// Show Registration page
router.get('/register', function(req, res) {
  res.render('register', { title: 'Register' });
});

// Register a new user
router.post('/register', async function(req, res) {
  try {
    let name = req.body.name.trim();
    let email = req.body.email.trim().toLowerCase();
    let password = req.body.password;
    let confirmPassword = req.body.confirmPassword;

    // Check required information
    if (!name || !email || !password || password.length < 8) {
      return res.status(400).send('Please enter valid registration details.');
    }

    // Check passwords match
    if (password !== confirmPassword) {
      return res.status(400).send('Passwords do not match.');
    }

    // Check if email is already registered
    let existingUser = await User.findOne({ email: email });

    if (existingUser) {
      return res.status(400).send('Email is already registered.');
    }

    // Hash password before saving
    let hashedPassword = await bcrypt.hash(password, 10);

    // Save user to MongoDB
    let newUser = new User({
      name: name,
      email: email,
      password: hashedPassword
    });

    await newUser.save();

    // Go to Login page
    res.redirect('/users/login');

  } catch (err) {
    console.log('Registration error:', err.message);
    res.status(500).send('Registration failed. Please try again.');
  }
});

/* GET Login page */
router.get('/login', function(req, res) {
  res.render('login', { title: 'Login' });
});

/* POST Login form */
router.post('/login', async function(req, res) {
  try {
    let email = (req.body.email || '').trim().toLowerCase();
    let password = req.body.password || '';

    // Find the registered user
    let user = await User.findOne({ email: email });

    if (!user) {
      return res.status(401).send('Invalid email or password.');
    }

    // Compare password with stored hash
    let passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.status(401).send('Invalid email or password.');
    }

    // Create a login session
    req.session.regenerate(function(err) {
      if (err) {
        return res.status(500).send('Login failed.');
      }

      req.session.userId = user._id.toString();

      req.session.save(function(err) {
        if (err) {
          return res.status(500).send('Login failed.');
        }

        res.redirect('/');
      });
    });

  } catch (err) {
    console.log('Login error:', err.message);
    res.status(500).send('Login failed. Please try again.');
  }
});

/* POST Logout */
router.post('/logout', function(req, res) {

  // Remove the user's login session
  req.session.destroy(function(err) {
    if (err) {
      return res.status(500).send('Logout failed.');
    }

    // Clear the session cookie
    res.clearCookie('connect.sid');

    // Return to the homepage
    res.redirect('/');
  });

});

/* Angular API routes */

// Register a new user
router.post('/api/register', async function(req, res) {
  try {
    let name = (req.body.name || '').trim();
    let email = (req.body.email || '').trim().toLowerCase();
    let password = req.body.password;
    let confirmPassword = req.body.confirmPassword;

    // Check required information
    if (!name || !email || !password || password.length < 8) {
      return res.status(400).json({ message: 'Please enter valid registration details.' });
    }

    // Check passwords match
    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match.' });
    }

    // Check if email is already registered
    let existingUser = await User.findOne({ email: email });

    if (existingUser) {
      return res.status(400).json({ message: 'Email is already registered.' });
    }

    // Hash password before saving
    let hashedPassword = await bcrypt.hash(password, 10);

    // Save user to MongoDB
    let newUser = new User({
      name: name,
      email: email,
      password: hashedPassword
    });

    await newUser.save();

    res.status(201).json({ message: 'Registration successful.' });

  } catch (err) {
    console.log('Registration error:', err.message);
    res.status(500).json({ message: 'Registration failed. Please try again.' });
  }
});

/* POST Angular Login */
router.post('/api/login', async function(req, res) {
  try {
    let email = (req.body.email || '').trim().toLowerCase();
    let password = req.body.password || '';

    // Find the registered user
    let user = await User.findOne({ email: email });

    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    // Compare password with stored hash
    let passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    // Create a login session
    req.session.regenerate(function(err) {
      if (err) {
        return res.status(500).json({ message: 'Login failed.' });
      }

      req.session.userId = user._id.toString();

      req.session.save(function(err) {
        if (err) {
          return res.status(500).json({ message: 'Login failed.' });
        }

        res.json({ message: 'Login successful.', loggedIn: true });
      });
    });

  } catch (err) {
    console.log('Login error:', err.message);
    res.status(500).json({ message: 'Login failed. Please try again.' });
  }
});

/* POST Angular Logout */
router.post('/api/logout', function(req, res) {

  // Remove the user's login session
  req.session.destroy(function(err) {
    if (err) {
      return res.status(500).json({ message: 'Logout failed.' });
    }

    // Clear the session cookie
    res.clearCookie('connect.sid');

    res.json({ message: 'Logout successful.', loggedIn: false });
  });

});

/* GET Angular login status */
router.get('/api/status', function(req, res) {
  res.json({
    loggedIn: !!req.session.userId
  });
});
module.exports = router;
