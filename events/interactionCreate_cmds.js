const { Events, Collection } = require('discord.js');
const moment = require('moment');

module.exports = {
    name: Events.InteractionCreate,
    async execute(interaction) {


        const { cooldowns } = interaction.client;
        if (!interaction.isChatInputCommand()) return;
        const command = interaction.client.commands.get(interaction.commandName);

        if (!command) {
			console.error(`Aucune commande "${interaction.commandName}" n'a été trouvé.`);
			return;
		}

        if (!cooldowns.has(command.data.name)) {
            cooldowns.set(command.data.name, new Collection());
        }

        const now = Date.now();
        const timestamps = cooldowns.get(command.data.name);
        const defaultCooldownDuration = 3;
        const cooldownAmount = (command.cooldown ?? defaultCooldownDuration) * 1000;

        if (timestamps.has(interaction.user.id)) {
            const expirationTime = timestamps.get(interaction.user.id) + cooldownAmount;

            if (now < expirationTime) {
                const expiredTimestamp = Math.round(expirationTime / 1000);
                return interaction.reply({ content: `Vous avez un cooldown sur la commande \`${command.data.name}\`...\nVous pourrez la réutiliser <t:${expiredTimestamp}:R>...` });
            }
        }

        timestamps.set(interaction.user.id, now);
        setTimeout(() => timestamps.delete(interaction.user.id), cooldownAmount);

		try {
			if (command.owner && interaction.sender.id !== process.env.PROPRIO) return;
			command.execute(interaction.client, interaction, interaction.user, interaction.options, interaction.client.sql);
		} catch (error) {
			console.error(error);
			if (interaction.replied || interaction.deferred) {
				await interaction.followUp({ content: `Il y a eu une erreur pendant l'execution de la commande...`, ephemeral: true });
			} else {
				await interaction.reply({ content: `Il y a eu une erreur pendant l'execution de la commande...`, ephemeral: true });
			}
		}
    }
};
