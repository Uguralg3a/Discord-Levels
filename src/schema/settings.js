const mongoHandler = require('../handlers/mongoHandler');

const COLLECTION = 'settings';

module.exports = {
    async getData(query = {}) {
        const db = mongoHandler.getDB();
        return db.collection(COLLECTION).find(query).toArray();
    },
    async addData({ guildId, booster = 0, enabled = true, levelUpMessage = null, maxXp = 15, minXp = 5, levelUpChannel = null, levelUpXp = 2500 }) {
        const db = mongoHandler.getDB();
        const data = { guildId, booster, enabled, levelUpMessage, maxXp, minXp, levelUpChannel, levelUpXp };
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
