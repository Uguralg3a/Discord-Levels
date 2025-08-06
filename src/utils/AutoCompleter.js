class AutoCompleter {
    constructor(option, choices) {
        this.option = option;
        this.choices = choices;
    }

    build() {
        return async (interaction) => {
            const focusedValue = interaction.options.getFocused();
            const filtered = this.choices.filter(choice =>
                choice.toLowerCase().startsWith(focusedValue.toLowerCase())
            );
            await interaction.respond(
                filtered.map(choice => ({ name: choice, value: choice }))
            );
        };
    }
}

module.exports = AutoCompleter;
