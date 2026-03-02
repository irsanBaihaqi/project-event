const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');

const app = express();
// Router
const categoriesRouter = require('./apps/api/v1/categories/router');
const ordersRouter = require('./apps/api/v1/order/router');
const v1 = '/api/v1/cms';
const notFoundMiddleware = require('./apps/middlewares/not-found');
const handlerErrorMiddleware = require('./apps/middlewares/handler-error');

app.use(express.json());
app.use(logger('dev'));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to the Project Event API'
    });
});
app.use(v1, categoriesRouter);
app.use(v1, ordersRouter);

app.use(notFoundMiddleware);
app.use(handlerErrorMiddleware);
module.exports = app;