const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
    // Caractéristiques de la commande "profil"
    category: "Jeu", // Catégorie de la commande
    data: new SlashCommandBuilder() // Initialisation de la commande slash (/profil)
    .setName('profil')
    .setDescription("Affiche votre profil de jeu")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild) // Permissions actives de la commandes
    .setDMPermission(false),
    async execute(bot, message, sender, args, station) { // Éxécution de la commande
        const row = new ActionRowBuilder(); // Tableaux des composants Discord

        let page = 0;

        // Tableau du profil utilisateur
        let fields = [
            {
                name: "Informations générales",
                value: "__Niveau 2000__\n\`Vie:\` ∞/100\n\`Énergie:\` ∞/100\n\`Argent:\` ∞"
            },
            {
                name: "Équipement",
                value: "\`Combat:\` Sabre laser (Niv. ∞)\n\`Minage:\` Foreuse (Niv. ∞)\n\`Exploration:\` Vaisseau (Niv. ∞)"
            },
            {
                name: "Ressources de Synthèses",
                value: "\`Minerai de fer:\` ∞\n\`Minerai de Cuivre:\` ∞\n\`Minerai de Titane:\` ∞\n\`Minerai de Nickel:\` ∞\n\`Minerai de Plomb:\` ∞\n\`Minerai d'Or:\` ∞"
            },
            {
                name: "Matériaux Spéciaux",
                value: "\`Clous renforcés:\` ∞\n\`Plaques en Alliage:\` ∞\n\`Cristaux d'énergie stabilisés:\` ∞\n\`Nanotubes de renforcements:\` ∞"
            }
        ]
        
        // Insertion de boutons du profil dans le tableau de composant
        fields.forEach(field => { // Pour chaque rubrique du profil
            row.addComponents(new ButtonBuilder()  // Ajouter un bouton
                .setCustomId(fields.indexOf(field).toString())
                .setLabel(field.name)
                .setStyle(ButtonStyle.Secondary)
            )
        })
        
        // Bouton de fin d'interaction avec le profil utilisateur
        let CloseButton = new ButtonBuilder()
        .setCustomId(fields.length.toString())
        .setLabel("Fermer")
        .setStyle(ButtonStyle.Danger)

        // Ajout du bouton dans le tableau de composants
        row.addComponents(CloseButton);

        // Structuration du message d'affichage
        let embed = new EmbedBuilder();
        embed.setAuthor({ name: "Profil de "+sender.username, iconURL: sender.displayAvatarURL() });
        embed.setFields([fields[page]]) // Rubrique affichée
        embed.setColor(bot.color)
        embed.setTimestamp();

        // Message qui va être envoyé
        const msg = await message.reply({
            embeds: [embed],
            components: [row]
         });

        // Initialisation d'un collecteur d'interactions avec les composants Discord du message
        const collector = msg.createMessageComponentCollector({
            filter: ({user}) => user.id === sender.id, // Interactions limitées à l'utilisateur
            time: 300000 // Valable pendant 5 minutes
        });

        // Mise en marche du collecteur d'interactions
        collector.on('collect', interaction => {
            if (page === interaction.customId) return;
            if (interaction.customId === fields.length.toString()) {
                collector.stop();
            } else {
                page = parseInt(interaction.customId);
                embed.setFields([fields[page]]);
                interaction.update({ embeds: [embed] });
            }
        });

        // Arrêt du collecteur d'interactions / Retrait des boutons d'interactions
        collector.on('end', () => message.editReply({ components: [] }));
    }
}
