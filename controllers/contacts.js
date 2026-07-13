const mongodb = require('../data/database');
const ObjectId = require('mongodb').ObjectId;

const getAll = async (req, res) => {
    //#swagger.tags = ['Hello world'];
    const contacts = await mongodb.getDb().db().collection('contacts').find();
    contacts.toArray().then((contacts) => {
        res.setHeader('Content-Type', 'application/json');
        res.status(200).json(contacts);
    });
}

const getSingle = async (req, res) => {
    //#swagger.tags = ['Hello world'];
    const userId = new ObjectId(req.params.id);
    const contacts = await mongodb.getDb().db().collection('contacts').find({ _id: req.params.id });
    contacts.toArray().then((contacts) => {
        res.setHeader('Content-Type', 'application/json');
        res.status(200).json(contacts[0]);
    })

    if (!contacts) {
        res.status(404).json({ message: 'Contact not found' });
    }
};

const createContact = async (req, res) => {
    //#swagger.tags = ['Hello world'];
    const newContact = {
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        email: req.body.email,
        favoriteColor: req.body.favoriteColor,
        birthday: req.body.birthday
    };
    const response = await mongodb.getDb().db().collection('contacts').insertOne(newContact);
    if (response.acknowledged) {
        res.status(201).json(response);
    } else {
        res.status(500).json(response.error || 'Some error occurred while creating the contact.');
    }
};

const updateContact = async (req, res) => {
    //#swagger.tags = ['Hello world'];
    const userId = new ObjectId(req.params.id);

    const updatedContact = {
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        email: req.body.email,
        favoriteColor: req.body.favoriteColor,
        birthday: req.body.birthday
    };
    const response = await mongodb.getDb().db().collection('contacts').updateOne({ _id: userId }, { $set: updatedContact });
    if (response.modifiedCount === 0) {
        res.status(404).json({ message: 'Contact not found' });
    } else {
        res.status(200).json(response);
    }
};

const deleteContact = async (req, res) => {
    //#swagger.tags = ['Hello world'];
    const userId = new ObjectId(req.params.id);
    const response = await mongodb.getDb().db().collection('contacts').deleteOne({ _id: userId });
    if (response.deletedCount === 0) {
        res.status(404).json({ message: 'Contact not found' });
    } else {
        res.status(200).json(response);
    }
};

module.exports = {
    getAll,
    getSingle,
    createContact,
    updateContact,
    deleteContact
};