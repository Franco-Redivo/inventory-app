const express = require('express');
const app = express();
const path = require('node:path');
dotenv = require('dotenv');
dotenv.config();
const developersRouter = require('./routes/developersRouter');
const genresRouter = require('./routes/genresRouter');
const gamesRouter = require('./routes/gamesRouter');
const indexRouter = require('./routes/index');

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use('/', indexRouter);
app.use('/developers', developersRouter);
app.use('/genres', genresRouter);
app.use('/games', gamesRouter);

const PORT = process.env.APP_PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});