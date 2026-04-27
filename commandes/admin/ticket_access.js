const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const Ephemeral = require('../../utils/Ephemeral');

module.exports = {
    category: 'Administration',
    data: new SlashCommandBuilder()
    .setName('ticket access')
    .setDescription('Ajoute un rôle par défaut à un créateur de tickets.')
    .addStringOption(option => option
        .setName('nom')
        .setDescription("Nom du créateur du ticket")
        .setRequired(true)
        .setAutocomplete(true)
    )
    .addRoleOption(option => option
        .setName('role')
        .setDescription("Rôle auquel on donne accès aux tickets.")
        .setRequired(true)
    )
    .setDMPermission(false)
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles),
    async autocomplete(bot, interaction, db) {
        let wickets = (await db.execute(`SELECT * FROM wickets WHERE guild="${interaction.guild.id}"`)).at(0)[0];
        let entry = interaction.options.getFocused(true);
        let choices = [];

        if (entry.name === "nom") {
            
            wickets.forEach(w => {
                if (!choices.includes(w.name)) choices.push(w.name);
            });
        }

        while (entry) {
            const filtered = choices.filter(choice => choice.startsWith(entry.value));

            try {
                await interaction.respond(
                    filtered.splice(0, 25).map(choice => ({ name: choice, value: entry.value }))
                )
            } catch (e) {
                interaction.responded = false
            }
        }
    },
    async execute(bot, message, sender, args, sql) {
        let [wickets, fields] = await sql.execute(`SELECT * FROM wickets WHERE guild="${message.guild.id}"`, [2, 2]);
        let nom = args.getString('nom');
        let role = args.getRole('role');
        if (nom.split(" ").length > 1) return message.reply(Ephemeral(`Le nom ne doit faire qu'un mot !`));
        if (!wickets.find(w => w.name === nom)) return message.reply(Ephemeral(`Ce créateur de tickets n'existe pas !`));
        let wicket = wickets.find(t => t.name === nom);
        if (wicket.access !== null && wicket.access.split("|").includes(role.id)) return message.reply(Ephemeral(`Ce rôle compte déjà parmi les rôles autorisées à accéder tous les wickets "**${wicket.name}**"`));
        let [tickets, field] = await sql.execute(`SELECT * FROM tickets WHERE wicket="${wicket.id}"`, [2, 2]);
        tickets.forEach(t => {
            let ch = message.guild.channels.cache.find(ch => ch.id === t.channel);
            if (!ch) return;
            ch.permissionOverwrites.create(role, { ViewChannel: true, SendMessages: true});
        });
        sql.execute(`UPDATE wickets SET access="${wicket.access === null ? role.id : wicket.access+`|${role.id}`}" WHERE id="${wicket.id}" AND guild="${message.guild.id}"`);
        await message.reply({ content: `Tous les détenteurs du rôles **${role.name}** pourront désormais accéder à tous les tickets "**${wicket.name}**"` });
    }
}
