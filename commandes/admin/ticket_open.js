const { SlashCommandBuilder, PermissionFlagsBits, ChannelType, PermissionsBitField, ButtonStyle, ActionRowBuilder, ButtonBuilder, EmbedBuilder } = require('discord.js');
const Ephemeral = require('../../utils/Ephemeral');

module.exports = {
    category: 'Administration',
    data: new SlashCommandBuilder()
    .setName('ticket open')
    .setDescription("Ouvre un ticket pour l'utilisateur concerné.")
    .addStringOption(option => option
        .setName('nom')
        .setDescription("Nom du créateur de tickets")
        .setRequired(true)
        .setAutocomplete(true)
    )
    .addUserOption(option => option
        .setName('user')
        .setDescription("Utilisateur concerné par le ticket.")
        .setRequired(true)
    )
    .setDMPermission(false)
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles),
    async autocomplete(bot, interaction, db) {
        let wickets = (await db.execute(`SELECT * FROM wickets WHERE guild="${interaction.guild.id}"`)).at(0);
        let entry = interaction.options.getFocused(true);
        let choices = [];

        if (entry.name === "nom") {
            
            wickets.forEach(w => {
                if (!choices.includes(w.name)) choices.push(w.name);
            });
        }

        while (entry) {
            const filtered = choices.filter(choice => choice.startsWith(entry.value));

            try {
                await interaction.respond(
                    filtered.splice(0, 25).map(choice => ({ name: choice, value: entry.value }))
                )
            } catch (e) {
                interaction.responded = false
            }
        }
    },
    async execute(bot, message, sender, args, sql) {
        const row = new ActionRowBuilder();
        let [wickets, fields] = await sql.execute(`SELECT * FROM wickets WHERE guild="${message.guild.id}"`, [2, 2]);
        let nom = args.getString('nom');
        let user = args.getUser('user');
        if (nom.split(" ").length > 1) return message.reply(Ephemeral(`Le nom ne doit faire qu'un mot !`));
        if (!wickets.find(w => w.name === nom)) return message.reply(Ephemeral(`Ce créateur de tickets n'existe pas !`));
        let wicket = wickets.find(t => t.name === nom);
        
        if (wicket) {
            message.guild.channels.create({
                name: `${wicket.name}-${wicket.count}`,
                type: ChannelType.GuildText,
                parent: wicket.category,
                permissionOverwrites: [
                    {
                        id: message.guild.id,
                        deny: [PermissionsBitField.Flags.ViewChannel, PermissionsBitField.Flags.SendMessages]
                    },
                    {
                        id: user.id,
                        allow: [PermissionsBitField.Flags.ViewChannel, PermissionsBitField.Flags.SendMessages]
                    }
                ]
            }).then(ch => {
                if (wicket.access !== null) wicket.access.split('|').forEach(ro => {
                    let r = message.guild.roles.cache.find(rol => rol.id === ro);
                    if (!r) return;
                    ch.permissionOverwrites.create(r, { ViewChannel: true, SendMessages: true });
                });
                message.reply({ content: `Un ticket "**${wicket.name}**" a été ouvert pour ${user} !` });
                let embed = new EmbedBuilder();
                embed.setAuthor({ name: `Ticket N°${wicket.count}` });
                embed.setColor(message.client.color);
                embed.setDescription(`Bienvenue dans ce ticket !\nAvant toute chose,\n- Pense à te montrer poli, un bonjour ne fera pas de mal !\n- Reste courtois tout au long du jugement, même en cas de désaccord !\n- Ne ping pas le staff, sauf cas de trop longue attente !`);
                let buttonid = `close-${wicket.id}`;
                let button = new ButtonBuilder()
                .setCustomId(buttonid)
                .setLabel(`Fermer le ticket`)
                .setStyle(ButtonStyle.Danger)
                .setEmoji('❎');
                row.addComponents(button);

                ch.send({ content: `${user}`, embeds: [embed], components: [row] }).then(m => {
                    m.pin();
                    wicket.count++;
                    message.client.sql.execute(`INSERT INTO tickets (wicket, channel, msg, close) VALUES ("${wicket.id}", "${ch.id}", "${m.id}", "${buttonid}")`);
                    message.client.sql.execute(`UPDATE wickets SET count="${wicket.count}" WHERE guild="${message.guild.id}"`);
                });
            });
        }
    }
}
