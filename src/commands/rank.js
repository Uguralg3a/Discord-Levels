const { SlashCommandBuilder } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder().setName("rank").setDescription("Shows the rank of a user").addUserOption(option =>
        option.setName("user")
            .setDescription("The user to check the rank of")
            .setRequired(false)
    ),
    async execute(interaction) {
        const user = await interaction.options.getUser("user") || interaction.user;
        const Level = require("../schemas/level");
        const Settings = require("../schemas/settings");

        if (!interaction.guild) {
            return interaction.reply({ content: "This command can only be used in a server.", ephemeral: true });
        }

    }
}