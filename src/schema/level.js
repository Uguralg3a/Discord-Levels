const mongoHandler = require('../handlers/mongoHandler');

const COLLECTION = 'level';

module.exports = {
    async getData(query = {}) {
        const db = mongoHandler.getDB();
        return db.collection(COLLECTION).find(query).toArray();
    },
    async addData({ guildId, userId, level = 0, xp = 0, username = null }) {
        const db = mongoHandler.getDB();
        const data = { guildId, userId, level, xp, username };
        const res = await db.collection(COLLECTION).insertOne(data);
        return res.insertedId;
    },
    async removeData(query) {
        const db = mongoHandler.getDB();
        return db.collection(COLLECTION).deleteMany(query);
    },
    async getById(id) {
        const db = mongoHandler.getDB();
        const { ObjectId } = require('mongodb');
        return db.collection(COLLECTION).findOne({ _id: new ObjectId(id) });
    },
    async removeById(id) {
        const db = mongoHandler.getDB();
        const { ObjectId } = require('mongodb');
        return db.collection(COLLECTION).deleteOne({ _id: new ObjectId(id) });
    },
    async editById(id, update) {
        const db = mongoHandler.getDB();
        const { ObjectId } = require('mongodb');
        return db.collection(COLLECTION).updateOne({ _id: new ObjectId(id) }, { $set: update });
    }
};
