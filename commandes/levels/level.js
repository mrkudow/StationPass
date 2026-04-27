const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const getProgress = require('../../utils/getProgress');
const getProgressBar = require('../../utils/getProgressBar');
const getLevel = require('../../utils/getLevel');
const requireXP = require('../../utils/requireXP');
const wait = require('node:timers/promises').setTimeout();

module.exports = {
    category: "Niveau",
    data: new SlashCommandBuilder()
    .setName('level')
    .setDescription("Affiche le niveau actuel.")
    .setDMPermission(false),
    async execute(bot, message, sender, args, station) {
        if (message.guild.id !== "914867917198344244") return;

        let classement = await bot.sql.execute(`SELECT * FROM activite ORDER BY actXp DESC`).at(0);
        let user = classement.find(c => c.actId === sender.id);
        if (!user) return message.reply({ content: "Vous n'avez encore aucun niveau, envoyez un simple premier message pour obtenir vos premiers points d'expérience.", ephemeral: true })
        let pos = classement.indexOf(user)+1;
        let progress = await getProgress(sender);
        let currentLevel = await getLevel(sender);
        let previousLevel = requireXP(currentLevel-1);
        let nextLevel = requireXP(currentLevel);

        let embed = new EmbedBuilder();
        embed.setAuthor({ iconURL: message.guild.iconURL(), name: `Statistiques de ${sender.username} !` });
        embed.setThumbnail(sender.displayAvatarURL());
        embed.setColor(bot.color);
        embed.addFields([
            {
                name: `Niveau ${currentLevel}`,
                value: `Points d'expérience: ${user.actXp}`
            },
            {
                name: `Prochain niveau: (${Math.round(progress*10)/10}%)`,
                value: `${previousLevel} ${getProgressBar(progress, 10)} ${nextLevel}`
            }
        ]);
        embed.setFooter({ text: `Vous êtes classé #${pos} du serveur !` });

        await message.reply({ embeds: [embed] });
    }
}
