module.exports = async (client, interaction) => {
    if (interaction.isChatInputCommand()) {
        // Slash Command
        const command = client.commands?.get(interaction.commandName);
        if (command) return command.execute(interaction);
        else return interaction.reply({ content: 'Unbekannter Befehl.', ephemeral: true });
    }
    if (interaction.isButton()) {
        // Button
        // Beispiel: Button-ID auswerten
        if (interaction.customId === 'example_button') {
            return interaction.reply({ content: 'Button "example_button" geklickt!', ephemeral: true });
        }
        return interaction.reply({ content: 'Button geklickt!', ephemeral: true });
    }
    if (interaction.isModalSubmit()) {
        // Modal
        if (interaction.customId === 'example_modal') {
            return interaction.reply({ content: 'Modal "example_modal" abgeschickt!', ephemeral: true });
        }
        return interaction.reply({ content: 'Modal abgeschickt!', ephemeral: true });
    }
    if (interaction.isStringSelectMenu()) {
        // Select Menu
        if (interaction.customId === 'example_select') {
            return interaction.reply({ content: `Select-Auswahl: ${interaction.values.join(', ')}`, ephemeral: true });
        }
        return interaction.reply({ content: 'Select Menu benutzt!', ephemeral: true });
    }
    if (interaction.isAutocomplete()) {
        // Autocomplete
        const command = client.commands?.get(interaction.commandName);
        if (command && typeof command.autocomplete === 'function') {
            return command.autocomplete(interaction);
        }
        // Fallback: leere Antwort
        return interaction.respond([]);
    }
};
