const { Events, InteractionType } = require('discord.js');
const dotenv = require('dotenv');
const loadDb = require("../deploy-mysql");
dotenv.config();

module.exports = {
	name: Events.InteractionCreate,
	async execute(interaction) {
        let db = await loadDb();
        let sender = interaction.user;

        if (interaction.type === InteractionType.ApplicationCommandAutocomplete) {
            const command = interaction.client.commands.get(interaction.commandName);

            try {
                await command.autocomplete(interaction.client, interaction, db);
            } catch (err) {
                console.error(err);
            }
        }
	},
};
