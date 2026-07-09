const mongodb = require('../data/database');
const ObjectId = require('mongodb').ObjectId;

const getAll = async (req, res) => {
    const contacts = await mongodb.getDb().db().collection('contacts').find();
    contacts.toArray().then((contacts) => {
        res.setHeader('Content-Type', 'application/json');
        res.status(200).json(contacts);
    });
}

const getSingle = async (req, res) => {

    const contacts = await mongodb.getDb().db().collection('contacts').find({ _id: req.params.id });
    contacts.toArray().then((contacts) => {
        res.setHeader('Content-Type', 'application/json');
        res.status(200).json(contacts[0]);
    })

    if (!contacts) {
        res.status(404).json({ message: 'Contact not found' });
    }
};

module.exports = {
    getAll,
    getSingle
};