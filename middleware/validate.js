const validator = require('../helpers/validate');

const validateContact = (req, res, next) => {
    const dataValidation = {
        firstName: 'required|string',
        lastName: 'required|string',
        email: 'required|email',
        favoriteColor: 'required|string',
        birthday: 'string'
    };

    validator(req.body, dataValidation, {}, (err, status) => {
        if (!status) {
            res.status(412)
                .send({
                    success: false,
                    message: 'Validation failed',
                    data: err
                });
        } else {
            next();
        }
    });
};

module.exports = validateContact;