const { Events, EmbedBuilder } = require("discord.js");
const logChannel = require("../utils/logChannel");
const getUserLog = require("../utils/getUserLog");
const voidEmbed = require("../utils/voidEmbed");


module.exports = {
    name: Events.GuildMemberRemove,
    async execute(member) {
        return;
        try {
            let channel = logChannel(member.guild);
            let embed = new EmbedBuilder();
            embed.setAuthor({ iconURL: member.client.user.displayAvatarURL(), name: `Un utilisateur vient de quitter le serveur !` });
            embed.setTimestamp();
            embed.setColor("954535");
            embed.addFields([{
                name: "Membre",
                value: getUserLog(member.user)
            }]);

            await channel.send({ embeds: [embed] });
        } catch(err) {
            console.error(err);
        }
    }
}