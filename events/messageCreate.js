const { Events, EmbedBuilder } = require('discord.js');
const moment = require('moment');
const giveXP = require('../utils/giveXP');
const getLevel = require('../utils/getLevel');

module.exports = {
    name: Events.MessageCreate,
    async execute(message) {
        if (!message.guild) return;
        let mutes_ch = ["979060097760235570", "916798845407592498", "1181686396973494402"];

        let roles = [
            {
                required: 1,
                role: "1193000524019154944"
            },
            {
                required: 11,
                role: "1193000852739346514"
            },
            {
                required: 21,
                role: "1193001034512085022"
            }
        ];
        let beta_ch = "916780041797505074";
        let beta_us = ["338655019685380098", "350311749984976906", "350324629036072960", "489540418112061440"];

        try {
            const { msg_cd } = message.client;
            if (message.author.bot) return;
            let bot = message.client;
            let users = (await bot.sql.execute(`SELECT * FROM activite WHERE actId="${message.author.id}"`)).at(0);
            if (users.length > 0) {
                let user = users[0];
            } else {
                bot.sql.execute(`INSERT INTO activite VALUES ("${message.author.id}", "0")`);
                users = (await bot.sql.execute(`SELECT * FROM activite WHERE actId="${message.author.id}"`)).at(0);
                if (users.length < 1) return;

                let nbInvocs = () => {
                    let res;
                    let rand = Math.random();
                    if (rand <= 1) res = 1;
                    if (rand <= 0.50) res = 2;
                    if (rand <= 0.20) res = 3;

                    return res;
                };

                let invocs = nbInvocs();

                let user = users[0];
                let embed = new EmbedBuilder();
                embed.setAuthor({ name: "Des invocations à récupérer !" });
                embed.setDescription("Soyez le.s premier.s à réagir pour en obtenir !");
                embed.setFooter({ text: `Il en reste ${invocs} à récupérer !` });
            }

            if (msg_cd.includes(message.author.id)) return;
            if (!msg_cd.includes(message.author.id)) msg_cd.push(message.author.id);
            let coef = [0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.2];
            let xp = 20*coef[Math.floor(Math.random()*coef.length)];

            let my_level = await getLevel(message.author);
            roles.forEach(r => {
                if (my_level >= r.required) {
                    if (!message.member.roles.cache.get(r.role)) {
                        let role = message.guild.getRole(r.role);
                        message.member.addRole(role);
                        message.author.send(`Vous avez atteint le niveau ${r.required} sur la __Slash Station__.\nVous recevez le rôle **${role.name}**.`);
                    }
                }
            });

            if (mutes_ch.includes(message.channel.id)) return;
            let newLevel = await giveXP(message.author, xp);
            if (newLevel) {
                let level = await getLevel(message.author);
                return message.channel.send(`${message.author} vous venez de passer au niveau ${level} !`);
            }

            setTimeout(() => {
                let index = msg_cd.indexOf(message.author.id);
                msg_cd.splice(index, 1);
            }, 5000);
        } catch (e) {
            console.error(e);
        }
    }
}
