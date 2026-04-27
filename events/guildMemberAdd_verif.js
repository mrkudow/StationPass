const { Events, EmbedBuilder, ActionRow, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const moment = require('moment');
const voidEmbed = require('../utils/voidEmbed.js')

module.exports = {
    name: Events.GuildMemberAdd,
    async execute(member) {
        try {
            let bot = member.client;
            if (member.user.id === "338655019685380098") {
                let rolek = member.guild.roles.cache.get('916793787538374746');
                return member.roles.add(rolek);
            };
            let components = new ActionRowBuilder();
            let ch_verif = member.guild.channels.cache.get("1074848910339756032");
            let nb_verif = [];
            let tries = 3;

            let i = 0;
            do {
                let dt = {};
                let nb = Math.floor((Math.random()*1000)+1);
                if (nb_verif.find(n => n.nb === nb)) return;
                let true_nb = nb_verif.filter(n => n.verif === true);
                if (true_nb.length > 0) {
                    dt.verif = false;
                } else {
                    if (i === 4 ) {
                        dt.verif = true;
                    } else {
                        if (Math.floor(Math.random()*5) > 2) {
                            dt.verif = true;
                        } else dt.verif = false;
                    }
                }
                dt.nb = nb;
                components.addComponents(new ButtonBuilder()
                .setCustomId(`${member.id}-${nb}`)
                .setLabel(nb.toString())
                .setStyle(ButtonStyle.Success)
                );
                nb_verif.push(dt);
                i++;
            } while (i < 5);

            let embed_verif = new EmbedBuilder()
            .setAuthor({ iconURL: member.guild.iconURL(), name: `Bienvenue ${member.user.username} !` })
            .setDescription(`Si tu souhaites accéder au serveur, il faudra d'abord vérifier que tu n'es pas un robot...\nPeux-tu appuyer sur le bouton correspondant au nombre __souligné__ ci-dessous ?\n\n${nb_verif.map(n => `${n.verif === true ? `__${n.nb}__` : `${n.nb}`}`).join(" - ")}`)
            .setColor(member.client.color)
            .setFooter({ text: `Tentatives restantes: ${tries}/3` });


            const msg = await ch_verif.send({ content: `${member}`, embeds: [embed_verif], components: [components] });

            const collector = msg.createMessageComponentCollector({
                filter: ({user}) => user.id === member.user.id,
                time: 300000*2
            });

            let todel = "";

            collector.on('collect', async interaction => {
                let id = interaction.message.id;
                if (todel.length < 1) todel = interaction.message.id;
                let check = false;
                let verif;
                if (tries === 0) return;
                if (interaction.customId.startsWith(member.user.id)) {
                    nb_verif.forEach(n => {
                        if (interaction.customId.endsWith(n.nb)) {
                            verif = n;
                            check = true;
                        }
                    });

                    if (check) {
                        if (verif.verif === true) {
                            embed_verif.setFooter({ text: `Vérification terminée !` });
                            embed_verif.setColor('16E215');
                            await interaction.channel.messages.fetch(id).then(m => m.edit({ embeds: [embed_verif], components: [] }));
                            await interaction.reply({ content: `Vous allez être redirigé vers l'ensemble du serveur...`, ephemeral: true });
                            setTimeout(async () => {
                                await interaction.channel.messages.fetch(id).then(m => m.delete());

                                let role = member.guild.roles.cache.get('916793787538374746');
                                member.roles.add(role);
                                let links = ["https://i.imgur.com/PXsTvQW.png", "https://i.imgur.com/uDAAxlS.png"];
                                let i = Math.floor(Math.random()*2);
                                let bots = 0;
                                member.guild.members.cache.forEach(m => {
                                    if (m.user.bot) bots++;
                                });
                                let pos = member.guild.memberCount-bots;

                                let ch_welcome = member.guild.channels.cache.get('914867918741856269');
                                let embed_welcome = new EmbedBuilder()
                                .setAuthor({ iconURL: member.guild.iconURL(), name: `Bienvenue ${member.user.username} !`  })
                                .setThumbnail(member.user.displayAvatarURL())
                                .setColor(member.client.color)
                                .setDescription(`Pour une expérience optimale, consulte tout d'abord notre salon <#916787147158220912> pour avoir accès au reste du serveur et personnalise ton séjour en récupérant ou supprimant des rôles dans le salon <#1200918438978277487>.\n\nProfite pleinement de ton temps parmi nous ! `)
                                .setImage(links[i])
                                .setFooter({ text: `Tu es le ${pos > 1 ? `${pos}ième` : `${pos}er`} membre du serveur !` })

                                await ch_welcome.send({ embeds: [embed_welcome] });
                                collector.stop();
                            }, 5000);

                        } else {
                            tries--;
                            embed_verif.setFooter({ text: `Tentatives restantes: ${tries}/3` });
                            embed_verif.setColor('E0190D');
                            await interaction.channel.messages.fetch(id).then(m => m.edit({ embeds: [embed_verif] }));
                            await interaction.reply({ content: `Le bouton appuyé ne correspond pas au bouton __souligné__...`, ephemeral: true });
                            if (tries === 0) {
                                setTimeout(async () => {
                                    await interaction.channel.messages.fetch(id).then(m => m.delete());
                                    member.send(`Vous venez d'être expulsé du serveur **${member.guild.name}** pour l'une des raisons suivantes:\n- Vous avez mis trop de temps à faire la vérification (10 minutes)\n- Vous avez utilisé toutes vos tentatives sans succès (3 tentatives)`);
                                    member.kick("Vérification non aboutie...");
                                    collector.stop();
                                }, 2000);
                            }
                        }
                    }
                }
            });

            collector.on('end', collected => {
                try {
                    ch_verif.messages.fetch(todel).then(m => m.delete()).catch();
                } catch(err) {
                    console.error(err);
                }
            });
        } catch(err) {
            console.error(err);
        }
    }
}
