const { Events, ActionRowBuilder, ChannelType, PermissionsBitField, EmbedBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const Ephemeral = require('../utils/Ephemeral');

module.exports = {
    name: Events.InteractionCreate,
    async execute(interaction) {

        if (interaction.isButton()) {
            const row = new ActionRowBuilder();
            let [wickets, field] = await interaction.client.sql.execute(`SELECT * FROM wickets WHERE guild="${interaction.guild.id}"`, [2, 2]);
            
            if (interaction.customId.startsWith('ticket')) {
                let wicket = wickets.find(w => w.interaction === interaction.customId);
                if (wicket) {
                    interaction.guild.channels.create({
                        name: `${wicket.name}-${wicket.count}`,
                        type: ChannelType.GuildText,
                        parent: wicket.category,
                        permissionOverwrites: [
                            {
                                id: interaction.guild.id,
                                deny: [PermissionsBitField.Flags.ViewChannel, PermissionsBitField.Flags.SendMessages]
                            },
                            {
                                id: interaction.user.id,
                                allow: [PermissionsBitField.Flags.ViewChannel, PermissionsBitField.Flags.SendMessages]
                            }
                        ]
                    }).then(ch => {
                        if (wicket.access !== null) wicket.access.split('|').forEach(ro => {
                            let r = interaction.guild.roles.cache.find(rol => rol.id === ro);
                            if (!r) return;
                            ch.permissionOverwrites.create(r, { ViewChannel: true, SendMessages: true });
                        });
                        interaction.reply(Ephemeral(`${ch}`));
                        let embed = new EmbedBuilder();
                        embed.setAuthor({ name: `Ticket N°${wicket.count}` });
                        embed.setColor(interaction.client.color);
                        embed.setDescription(`Bienvenue dans ce ticket !\nAvant toute chose,\n- Pense à te montrer poli, un bonjour ne fera pas de mal !\n- Reste courtois tout au long du jugement, même en cas de désaccord !\n- Ne ping pas le staff, sauf cas de trop longue attente !`);
                        let buttonid = `close-${wicket.id}`;
                        let button = new ButtonBuilder()
                        .setCustomId(buttonid)
                        .setLabel(`Fermer le ticket`)
                        .setStyle(ButtonStyle.Danger)
                        .setEmoji('❎');
                        row.addComponents(button);

                        ch.send({ content: `${interaction.user}`, embeds: [embed], components: [row] }).then(m => {
                            m.pin();
                            wicket.count++;
                            interaction.client.sql.execute(`INSERT INTO tickets (wicket, channel, msg, close) VALUES ("${wicket.id}", "${ch.id}", "${m.id}", "${buttonid}")`);
                            interaction.client.sql.execute(`UPDATE wickets SET count="${wicket.count}" WHERE guild="${interaction.guild.id}"`);
                        });
                    });
                }
            } else if (interaction.customId.startsWith("close")) {
                let [wicket, field] = await interaction.client.sql.execute(`SELECT * FROM tickets WHERE close="${interaction.customId}" AND channel="${interaction.channel.id}"`);
                if (wicket.length > 0) {
                    interaction.reply(`Le ticket va être fermé d'ici quelques secondes...`).then(m => {
                        setTimeout(() => {
                            try {
                                interaction.client.sql.execute(`DELETE FROM tickets WHERE close="${interaction.customId}" AND channel="${interaction.channel.id}"`);
                                interaction.channel.delete();
                            } catch (e) {console.error(e)}
                        }, 5000);
                    });
                }
            }
        }
    }
}
