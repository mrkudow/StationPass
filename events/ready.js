const { Events, ActivityType } = require('discord.js');
const loadDb = require('../deploy-mysql');
const moment = require('moment');

module.exports = {
    name: Events.ClientReady,
    once: true,
    async execute(bot) {
        bot.sql = await loadDb();
        console.log(`[BOT] ${bot.user.username} est connecté !`);
        bot.user.setActivity({ name: `MP: Contacter l'administration`, type: ActivityType.Custom });

        let users = (await bot.sql.execute(`SELECT * FROM activite`)).at(0);
        users.forEach(u => {
            if (!bot.guilds.cache.get("507746583207477258").members.cache.get(u.actId)) {
                bot.sql.execute(`DELETE FROM activite WHERE actId="${u.actId}"`);
            }
        });

        bot.guilds.cache.forEach(async g => {
            await bot.sql.execute(`INSERT INTO guilds VALUES ("${g.id}")`);
        })

        let guild = bot.guilds.cache.get("507746583207477258") 
        let chan = guild.channels.cache.get("1302661606903124070");
        let members = guild.members;
        let bots = 0;
        members.cache.forEach(m => {
            if (m.user.bot) bots++;
        });
        
        chan.edit({ name: `Membres: ${guild.memberCount-bots}` });
    }
};