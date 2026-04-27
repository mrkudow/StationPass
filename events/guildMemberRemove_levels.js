const { Events, EmbedBuilder } = require("discord.js");
const logChannel = require("../utils/logChannel");
const getUserLog = require("../utils/getUserLog");
const voidEmbed = require("../utils/voidEmbed");


module.exports = {
    name: Events.GuildMemberRemove,
    async execute(member) {
        try {
            await member.client.sql.execute(`DELETE FROM activite WHERE actId="${member.user.id}"`);
        } catch(err) {console.error(err)}
    }
}