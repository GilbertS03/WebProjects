//configuring the dotenv file
require('dotenv').config();

// my main dependencies
const express = require('express');
const cors = require('cors');
const path = require('path');
const morgan = require('morgan');
const { engine } = require('express-handlebars');
const methodOverride = require('method-override');

//creating my express object
const app = express();

// Middlewares
app.use(cors()); // fixed
if(process.env.NODE_ENV !== 'production') {
    app.use(morgan('dev'));
}

//Body parsing and static files
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(methodOverride('_method'));

// Set year for views
app.use((req, res, next) => {
    res.locals.year = new Date().getFullYear();
    next();
});

// View engine
app.engine('hbs', engine({
    extname: '.hbs',
    defaultLayout: 'main',
    layoutsDir: path.join(__dirname, 'views', 'layouts')
}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// Routes
const studentRoutes = require('./routes/studentRoutes');
app.use('/', studentRoutes);

// 404 handler
app.use((req, res) => res.status(404).render('404', { title: '404: Page Not Found' }));

// 500 handler
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).render('500', { title: 'Internal Server Error' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
