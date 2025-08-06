const { MongoClient } = require('mongodb');

let client;
let db;

module.exports = {
    async connect(uri, dbName) {
        if (!uri) throw new Error('MongoDB URI fehlt!');
        client = new MongoClient(uri, { useUnifiedTopology: true });
        await client.connect();
        db = client.db(dbName);
        console.log('MongoDB verbunden:', dbName);
        return db;
    },
    getDB() {
        if (!db) throw new Error('MongoDB ist nicht verbunden!');
        return db;
    },
    async close() {
        if (client) await client.close();
        db = null;
        client = null;
    }
};
