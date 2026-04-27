const { Events, Collection } = require('discord.js');
const moment = require('moment');

module.exports = {
    name: Events.InteractionCreate,
    async execute(interaction) {
        return

        let nochange = [{ msg: "1200918744692686911", roles: [ "1014899185251790848", "1014899351568523375" ] }];

        if (interaction.isButton()) {
            if (interaction.customId.startsWith("role")) {
                let roleid = interaction.customId.split("role-");
                if (interaction.customId.endsWith(roleid[1])) {
                    if (nochange.find(nc => nc.msg === interaction.message.id)) {
                        let add = true;
                        let msg = nochange.find(nc => nc.msg === interaction.message.id);
                        msg.roles.forEach(r => {
                            if (interaction.member.roles.cache.get(r)) add = false;
                        });

                        if (!add) return interaction.reply({ content: `Les rôles concernant la catégorie d'âge ne sont pas modifiables à volonté.\nVeuillez vous adresser à un administrateur pour effectuer un changement avec une justification de celui-ci...`, ephemeral: true });
                        interaction.member.roles.add(roleid[1]);
                        let role = interaction.guild.roles.cache.get(roleid[1]);
                        await interaction.reply({ content: `Distribution du rôle ${role} ...\nLes rôles de la catégorie d'âge ne sont pas modifiables à volonté.\nVeuillez vous adresser à un administrateur pour effectuer un changement avec une justification de celui-ci...`, ephemeral: true });
                    } else {
                        if (!interaction.member.roles.cache.get(roleid[1])) {
                            interaction.member.roles.add(roleid[1]);
                            let role = interaction.guild.roles.cache.get(roleid[1]);
                            await interaction.reply({ content: `Distribution du rôle ${role} ...`, ephemeral: true });
                        } else {
                            interaction.member.roles.remove(roleid[1]);
                            let role = interaction.guild.roles.cache.get(roleid[1]);
                            await interaction.reply({ content: `Retrait du rôle ${role} ...`, ephemeral: true });
                        }
                    }
                }
            }
        }
    }
};
