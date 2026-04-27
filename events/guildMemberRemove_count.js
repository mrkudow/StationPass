const { Events } = require('discord.js');

module.exports = {
    name: Events.GuildMemberRemove,
    async execute(member) {
        if (member.guild.id === "914867917198344244") {
            let bots = 0;
            member.guild.members.cache.forEach(m => {
                if (m.user.bot) bots++;
            });
            let chan = member.guild.channels.cache.get('1226954108762853426');
            await chan.edit({ name: `Membres: ${member.guild.memberCount-bots}` });
        }
    }
}
