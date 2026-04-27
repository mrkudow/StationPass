const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder, ActionRow, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const getProgress = require('../../utils/getProgress');
const getProgressBar = require('../../utils/getProgressBar');
const getLevel = require('../../utils/getLevel');
const requireXP = require('../../utils/requireXP');
const getLevelByXP = require('../../utils/getLevelByXP');

module.exports = {
    category: "Niveau",
    data: new SlashCommandBuilder()
    .setName('leaderboard')
    .setDescription("Affiche le classement actuel des niveaux.")
    .setDMPermission(false),
    async execute(bot, message, sender, args, station) {
        if (message.guild.id !== "914867917198344244") return;

        let id = () => {
            let id = "";
            for (let j = 0; j > 6; j++) {
                id += Math.floor(Math.random()*10);
            };

            return id;
        };

        let cmd = id();
        let classement = await bot.sql.execute(`SELECT * FROM activite ORDER BY actXp DESC`).at(0);
        let users = classement;
        let pos;
        if (users.length < 1) { 
            pos = 0
        } else pos = classement.indexOf(classement.find(c => c.actId === sender.id))+1;
        let components = new ActionRowBuilder();
        let n = 0;
        let i = 1;
        let pages = [];

        do {
            pages.push(classement.splice(0, 10).map(pos => {
                let guys = bot.users.cache.get(pos.actId);
                let lvl = getLevelByXP(pos.actXp);
                return `- ${i++} ¤ **${guys.username}**\n\`Niveau ${lvl}\`\n\`EXP: ${pos.actXp}\``;
            }).join("\n\n"));
        } while (classement.length > 0);

        let embed = new EmbedBuilder();
        embed.setAuthor({ iconURL: message.guild.iconURL(), name: `Classement des niveaux !` });
        embed.setColor(bot.color);
        if (pos !== 0) embed.setDescription(`Vous êtes classé #${pos} du serveur !`);
        embed.addFields([
            {
                name: `Classement (Page ${n+1}/${pages.length < 1 ? 1 : pages.length})`,
                value: pages.length > 0 ? pages[n] : `*Il n'y a encore aucun classement...*`
            }
        ]);

        if (pages.length > 1) {
            components.addComponents(
                new ButtonBuilder()
                .setCustomId(`lb1-${sender.id}-${cmd}`)
                .setEmoji('⬅️')
                .setLabel("Page précédente")
                .setStyle(ButtonStyle.Primary),
                new ButtonBuilder()
                .setCustomId(`lb2-${sender.id}-${cmd}`)
                .setEmoji('➡️')
                .setLabel("Page suivante")
                .setStyle(ButtonStyle.Primary)
            )
        } else {
            await message.reply({ embeds: [embed] });
            return;
        };

        const msg = await message.reply({ embeds: [embed], components: [components] });
        const collector = msg.createMessageComponentCollector({
            filter: ({user}) => user.id === sender.id,
            time: 300000*1
        });

        collector.on('collect', async interaction => {
            if (interaction.customId.includes(sender.id) && interaction.customId.includes(cmd)) {
                if (interaction.customId.startsWith("lb1")) {
                    if (pages.length < 2) return;
                    if (n === 0) return;
                    n--;
                    embed.data.fields[0].name = `Classement (Page ${n+1}/${pages.length < 1 ? 1 : pages.length})`;
                    embed.data.fields[0].value = pages[n];

                    await interaction.update({ embeds: [embed] });
                } else if (interaction.customId.startsWith("lb2")) {
                    if (pages.length < 2) return;
                    if (n === pages.length-1) return;
                    n++;
                    embed.data.fields[0].name = `Classement (Page ${n+1}/${pages.length < 1 ? 1 : pages.length})`;
                    embed.data.fields[0].value = pages[n];

                    await interaction.update({ embeds: [embed] });
                }
            }
        });
    }
}
