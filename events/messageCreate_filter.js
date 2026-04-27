const { Events } = require('discord.js');

module.exports = {
    name: Events.MessageCreate,
    async execute(message) {
        if (!message.guild) return;
        if (message.guild.id !== "914867917198344244") return;
        if (message.author.bot) return;
        let banned = ["peepo", "kermit", "puppet", "marionnette"];
        
        try {
            banned.forEach(b => {
                let msg = message.content.toLowerCase();
                if (msg.includes(b)) {
                    if (message.author.bot) return;
                }
            })
            if (message.content.includes("peepo") || message.content.includes("Peepo")) {
                await message.reply({ content: "Votre message a été supprimé car il contient des mots ou du contenu sensible, soyez prudent à l'avenir.\n(CF. Règle N°2)\n\nYuour message got deleted because he's containing sensitive words or content, please be cautious.\n(CF. Rule N°2)" });
                return message.delete();
            }
        } catch (e) {
            console.error("Impossible de supprimer un message.");
        }
    }
}