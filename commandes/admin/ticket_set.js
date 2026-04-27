const { SlashCommandBuilder, PermissionFlagsBits, ChannelType, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const GenerateID = require('../../utils/GenerateID');
const getEmoteString = require('../../utils/getEmoteString');
const Ephemeral = require('../../utils/Ephemeral');

module.exports = {
    category: 'Administration',
    data: new SlashCommandBuilder()
    .setName('ticket set')
    .setDescription('Paramètre un créateur de tickets.')
    .addStringOption(option => option
        .setName('nom')
        .setDescription("Nom du créateur du ticket (1 seul mot exigé)")
        .setRequired(true)
    )
    .addChannelOption(option => option
        .setName('channel')
        .addChannelTypes(ChannelType.GuildText)
        .setDescription("Salon où pourra s'effectuer l'ouverture d'un ticket.")
        .setRequired(true)
    )
    .addChannelOption(option => option
        .setName('category')
        .addChannelTypes(ChannelType.GuildCategory)
        .setDescription("Catégorie où seront créés les tickets.")
        .setRequired(true)
    )
    .setDMPermission(false)
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),
    async execute(bot, message, sender, args, sql) {
        let [wickets, fields] = await sql.execute(`SELECT * FROM wickets WHERE guild="${message.guild.id}"`, [2, 2]);
        let nom = args.getString('nom');
        let channel = args.getChannel('channel');
        let category = args.getChannel('category');
        if (nom.split(" ").length > 1) return message.reply(Ephemeral(`Le nom ne doit faire qu'un mot !`));
        if (wickets.find(w => w.name === nom)) return message.reply(Ephemeral(`Un créateur de ticket de ce nom existe déjà...`));
        if (!channel.type === 0) return message.reply(Ephemeral(`Veuillez indiquer un salon textuel en premier paramètre !`));
        if (!category.type === 4) return message.reply(Ephemeral(`Veuillez indiquer une catégorie en second paramètre !`));

        let embed = new EmbedBuilder();
        const row = new ActionRowBuilder();
        embed.setAuthor({ name: `Ticket "${nom}"` });
        embed.setDescription(`Réagissez à la réaction ci-dessous pour ouvrir le ticket:`);
        embed.setColor(bot.color);
        let ticketid = GenerateID("ticket");
        let button = new ButtonBuilder()
        .setCustomId(`ticket-${ticketid}`)
        .setLabel("Ouverture d'un ticket")
        .setStyle(ButtonStyle.Primary)
        .setEmoji("📨");

        row.addComponents(button);

        channel.send({ embeds: [embed], components: [row] }).then(async m => {

            sql.execute(`INSERT INTO wickets (guild, id, interaction, channel, name, category, emoji, msg) VALUES ("${message.guild.id}", "${ticketid}", "ticket-${ticketid}", "${channel.id}", "${nom}", "${category.id}", "${getEmoteString("📨", null)}", "${m.id}")`);
            await message.reply({ content: `Le message de ticket a été posté avec succès !` });
        });
    }
}
