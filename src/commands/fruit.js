const { SlashCommandBuilder } = require('discord.js');
const AutoCompleter = require('../utils/AutoCompleter');

const fruits = ['Apfel', 'Banane', 'Kirsche', 'Orange', 'Birne', 'Traube', 'Melone'];
const autocomplete = new AutoCompleter('fruit', fruits).build();

module.exports = {
    data: new SlashCommandBuilder()
        .setName('fruit')
        .setDescription('Wähle eine Frucht aus!')
        .addStringOption(option =>
            option.setName('fruit')
                .setDescription('Fruchtname')
                .setAutocomplete(true)
                .setRequired(true)
        ),
    async execute(interaction) {
        const fruit = interaction.options.getString('fruit');
        await interaction.reply(`Du hast **${fruit}** gewählt!`);
    },
    autocomplete
};
