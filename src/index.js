
const { Client, GatewayIntentBits, Partials, Collection } = require("discord.js");
require("dotenv").config();
const path = require("path");
const fs = require("fs");

const INTENTS = Object.values(GatewayIntentBits);
const PARTIALS = Object.values(Partials);

const client = new Client({ intents: INTENTS, partials: PARTIALS });
client.commands = new Collection();

// Slash-Commands laden
const commandsPath = path.join(__dirname, "commands");
if (fs.existsSync(commandsPath)) {
    const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
    for (const file of commandFiles) {
        const command = require(path.join(commandsPath, file));
        if (command.data && command.execute) {
            client.commands.set(command.data.name, command);
        }
    }
}

// Events automatisch aus eventsca laden
const eventsPath = path.join(__dirname, "eventsca");
if (fs.existsSync(eventsPath)) {
    const eventFiles = fs.readdirSync(eventsPath).filter(file => file.endsWith('.js'));
    for (const file of eventFiles) {
        const event = require(path.join(eventsPath, file));
        if (event.once) {
            client.once(event.name, (...args) => event.execute(...args, client));
        } else {
            client.on(event.name, (...args) => event.execute(...args, client));
        }
    }
}

if (process.env.DEBUG === "true") {
    client.on("debug", (info) => {
        console.log(`DEBUG: ${info}`);
    });
}

if (!process.env.TOKEN || process.env.TOKEN === "") {
    console.error("No token provided. Please set the TOKEN environment variable.");
    process.exit(1);
}


// MongoDB-Handler verbinden, falls URI vorhanden
const mongoHandler = require("./handlers/mongoHandler");
if (process.env.MONGO_URI && process.env.MONGO_DB) {
    mongoHandler.connect(process.env.MONGO_URI, process.env.MONGO_DB).catch(err => {
        console.error("MongoDB-Verbindung fehlgeschlagen:", err);
        process.exit(1);
    });
} else {
    console.warn("Warnung: Keine MONGO_URI oder MONGO_DB in der .env gesetzt. MongoDB wird nicht verbunden.");
}

// AutoCompleter-Export für spätere Nutzung
module.exports.AutoCompleter = require("./utils/AutoCompleter");

client.login(process.env.TOKEN).catch(console.error);