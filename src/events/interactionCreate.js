module.exports = {
    name: 'interactionCreate',
    once: false,
    async execute(interaction, client) {
        const handler = require('../handlers/interactionHandler');
        await handler(client, interaction);
    },
};
