const express = require('express');
const bodyParser = require('body-parser');

const mongodb = require('./data/database');
const app = express();
app.use(bodyParser.json());

const port = process.env.PORT || 3000;

app.use('/', require('./routes'));

mongodb.initDb((err) => {
    if (err) {
        console.log(err);
    } else {
        app.listen(port, () => {
            console.log(`Database is running on port ${port}`);
        });
    }
});