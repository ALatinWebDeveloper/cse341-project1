const express = require('express');
const router = express.Router();

const contactsController = require('../controllers/contacts.js');
const validateContact = require('../middleware/validate.js');
const validate = require('../helpers/validate.js');

router.get('/', contactsController.getAll);

router.get('/:id', contactsController.getSingle);

router.post('/', validateContact, contactsController.createContact);

router.put('/:id', validateContact, contactsController.updateContact);

router.delete('/:id', contactsController.deleteContact);

module.exports = router;