# JAC Trades

LIVE ON BACK END RENDER: https://jac-trades.onrender.com/
GITHUB PORTFOLIO: https://github.com/vonzubena/INFR3120-Fall26-Project
LIVE ON FRONT END RENDER: https://jac-trades-frontend.onrender.com

INFR3120 Web and Scripting Programming, Fall 2026, Group 7

A used car marketplace. Sellers post a car with the "Sell Your Car" form, and the listings show as cards on the home page.

## Running

1. Create a `.env` file in the main folder with the MongoDB connection string
   ```
   MONGO_URI=your-mongodb-atlas-connection-string
   ```
2. Install and start:
   ```
   npm install
   npm start
   ```
3. Open http://localhost:3000

## Database

Car listings are stored in MongoDB Atlas (cloud database). The connection string is kept in `.env`, which is listed in `.gitignore`, so the password is never pushed to GitHub. On Render it is set as the `MONGO_URI` environment variable.

## Folder structure

```
Group7Project-1/
├── client/                    Angular frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── Partials/      header, main-nav, footer components
│   │   │   ├── pages/         home, about, product, contact, login, register,
│   │   │   │                  list-car, buy-car, edit-car, error
│   │   │   ├── services/      auth.ts, car.ts (call the backend API)
│   │   │   └── app.routes.ts  Angular page routes
│   │   ├── Assets/            images (team logo)
│   │   ├── Content/           styles.css
│   │   └── Script/            app.js
│   ├── angular.json
│   └── package.json
├── models/
│   ├── car.js                 Car model (MongoDB schema for listings)
│   └── user.js                User model (MongoDB schema for accounts)
├── public/
│   ├── assets/
│   ├── content/
│   │   └── app.css
│   ├── images/
│   │   └── jac-trades-logo.png   team logo
│   └── script/
│       └── app.js             browser script (IIFE)
├── routes/
│   ├── api.js                 JSON API routes for the Angular frontend (cars)
│   ├── index.js               EJS page routes, Sell Your Car, Edit and Delete
│   └── users.js               register, login and logout (pages and API)
|   └── auth.js                API routes for the login
├── views/
│   ├── Partials/
│   │   ├── header.ejs
│   │   ├── main_nav.ejs
│   │   └── footer.ejs
│   ├── index.ejs              home page with listing cards
│   ├── list_car.ejs           Sell Your Car form
│   ├── edit_car.ejs           Edit Car form
│   ├── buy_car.ejs            Buy a Car inquiry form
│   ├── login.ejs
│   ├── register.ejs
│   ├── about.ejs
│   ├── product.ejs            Products & Services
│   ├── contact.ejs
│   └── error.ejs
├── .env                       secrets (not on GitHub)
├── .gitignore
├── app.js                     Express setup, MongoDB connection, sessions, CORS
├── server.js                  starts the server (moved from bin/www)
├── package.json
└── README.md
```

## Code sources

Most of the code follows the INFR3120 lectures (express-generator setup, Express routing with `res.render`, Bootstrap, Font Awesome). Code not covered in the lectures is listed below.

| Code | File | Source |
|---|---|---|
| `router.post`, `req.body` and `res.redirect` in the route that saves a new listing | `routes/index.js` | Express documentation, https://expressjs.com |
| EJS `<% %>` tags used to loop through the listings | `views/index.ejs` | EJS documentation, https://ejs.co |
| Bootstrap classes (grid, cards, forms, buttons) | `views/*.ejs` | Bootstrap documentation, https://getbootstrap.com |
| Icons | `views/*.ejs` | Font Awesome Free, https://fontawesome.com |
| Angular project setup | `client/` | Angular CLI, https://angular.dev |
| CORS setup so the Angular frontend can call the backend | `app.js` | cors, https://www.npmjs.com/package/cors |
| Mongoose connection, schemas and `find`, `create`, `findById`, `findByIdAndUpdate`, `findByIdAndDelete` | `app.js`, `models/`, `routes/index.js`, `routes/api.js` | Mongoose documentation, https://mongoosejs.com |
