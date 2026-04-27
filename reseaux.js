const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const getProgress = require('../../utils/getProgress');
const getProgressBar = require('../../utils/getProgressBar');
const getLevel = require('../../utils/getLevel');
const requireXP = require('../../utils/requireXP');
const wait = require('node:timers/promises').setTimeout();

module.exports = {
    data: new SlashCommandBuilder()
    .setName('rules')
    .setDescription("Affiche les règles.")
    .setDMPermission(false),
    async execute(bot, message, sender, args, station) {
        let ReseauxEmbed = new EmbedBuilder();
        let YtbEmbed = new EmbedBuilder(); 
        let DiscordEmbed =  new EmbedBuilder();
        let XEmbed =  new EmbedBuilder();
        let TikEmbed =  new EmbedBuilder();
        let InstaEmbed =  new EmbedBuilder();
        let RedditEmbed =  new EmbedBuilder();

        let FREmbed = new EmbedBuilder();
        let ENGEmbed = new EmbedBuilder();
        let FRRules = new EmbedBuilder();
        let FRPresentation = new EmbedBuilder();
        let ENGRules = new EmbedBuilder();
        let ENGPresentation = new EmbedBuilder();
        let Separate = new EmbedBuilder();

        Separate.setImage("https://i.imgur.com/5N0j4rH.png");

        FREmbed.setDescription(`Pour vous intégrer à la Slash Station, il est obligatoire de prendre connaissance des règles qui régissent celles-ci ! Vous pourrez les retrouver les ci-dessous !`);
        FREmbed.setImage("https://i.imgur.com/5N0j4rH.png");
        FREmbed.setThumbnail("https://i.imgur.com/6JIzZLu.png");
        FREmbed.setColor("954535");

        ENGEmbed.setDescription(`To integrate you to the Slash Station, it is required to read the rules established !\nYou will be able to find them below !`);
        ENGEmbed.setImage("https://i.imgur.com/5N0j4rH.png");
        ENGEmbed.setThumbnail("https://i.imgur.com/n4iRCyz.png");
        ENGEmbed.setColor("954535");

        FRRules.setAuthor({ name: "Bienvenue dans la Slash Station !" });
        FRRules.setThumbnail("https://i.imgur.com/6JIzZLu.png");
        FRRules.setTitle("Voici les règles du serveur:");
        FRRules.setColor("7cb3ff");
        FRRules.setDescription(`**1. Lecture Obligatoire :**
> Nous vous prions de lire attentivement l'ensemble des règles énoncées ci-dessous. L'ignorance des règles ne saurait justifier le non-respect de celles-ci.

**2. Contenu Sensible :**
> Lors du partage de contenu, soyez conscient que certaines personnes peuvent avoir des phobies ou des sensibilités particulières. Il est catégoriquement interdit de partager des images d'araignées, de clowns, de poupées, de marionnettes ou tout autre contenu potentiellement perturbateur. Nous encourageons la prudence et la considération envers les différents membres de la communauté. Si vous avez des doutes sur le caractère approprié d'un contenu, demandez l'avis d'un modérateur avant de le partager.

**3. Comportement Respectueux :**
> Adoptez un comportement respectueux envers les autres membres. Les propos offensants, la discrimination, le harcèlement et tout ce qui est susceptible de porter atteinte à autrui ne seront pas tolérés.

**4. Respect de la Vie Privée :**
> Évitez de divulguer des informations personnelles, qu'elles vous concernent ou concernent d'autres membres, afin de protéger la vie privée de chacun.

**5. Pas de Publicités :**
> Toute forme de publicité, y compris les invitations de serveurs, etc., est strictement interdite sans l'autorisation expresse d'un modérateur. L'autopromotion, y compris via des dessins dans les salons, est également proscrite.

**6. Interdiction du Spam (Écrit ou Vocal) :**
> Tout type de spam, que ce soit sous forme écrite ou vocale, est strictement interdit. De plus, il est formellement interdit d'épier les conversations vocales d'un groupe de personnes. Le respect de la vie privée est primordial, et ce qui est discuté à l'intérieur des salons vocaux doit rester confidentiel. Nous comptons sur votre compréhension et votre respect envers les membres de la communauté.

**7. Contenu Respectueux :**
> Aucun contenu violent, obscène, ou NSFW (nudité, sexe, hyperviolence, etc.) n'est toléré, que ce soit sous forme de texte, d'images, ou de liens. Nous comptons sur votre discernement, particulièrement dans les salons où des membres plus jeunes peuvent se trouver.

**8. Limite d'âge pour les Salons Vocaux :**
> Les personnes que nous estimons ne pas avoir au moins 13 ans ne seront pas autorisées à rejoindre les salons vocaux, par mesure de sécurité. Une vérification peut être effectuée par message privé en cas de doute.`);
        FRRules.setImage("https://i.imgur.com/5N0j4rH.png");

        FRPresentation.setDescription(`*L'objectif principal est de s'amuser tout en respectant les autres membres. Faisons en sorte que chacun passe un moment agréable sur notre serveur. Cela vise à garantir que notre espace reste agréable pour tous, en prenant en compte les diverses sensibilités de nos membres. Merci de votre compréhension et de votre respect envers les autres.
En respectant ces règles, vous contribuez à créer une communauté agréable et accueillante sur la Slash Station. Merci de votre coopération !*`);
        FRPresentation.setImage("https://i.imgur.com/cOX8np9.png");
        FRPresentation.setColor("fcb6cf");
        FRPresentation.setFooter({ text: "🦀En route pour la danse du crabe !" });

        ENGRules.setAuthor({ name: "Welcome to the Slash Station !" });
        ENGRules.setThumbnail("https://i.imgur.com/n4iRCyz.png");
        ENGRules.setTitle("Here are the server rules:");
        ENGRules.setColor("7cb3ff");
        ENGRules.setDescription(`1. **Mandatory Rules :**

> We kindly ask you to carefully read the rules stated below. Ignorance of the rules will not justify the non-respect of your actions.

2. **Sensitive Content :**

> When you share some content, there is some people that can have phobias or other sensitive thing in particular. It is strictly prohibited to share picture of spiders, clowns, dolls, puppets or anything that could be disturbing. We are encouraging the care and thoughtfulness towards the deferent members of the community. If you have a doubt about the approved content, ask the opinon of the staff before sharing.

3. **Respectfull Behavior :**

> Adopt a respectful behavior towards the members. Offensive remarks, discrimination, bullying and any forms of harassment is not tolerated.

4. **Respect of Privacy :**

> Avoid disclosing personal information that is concerns you or any other members to protect their privacy.

5. **No Advertising :**

> Any form of advertisement including server invites etc.. is strictly prohibited without permissions of a moderator. Self-promotion even from drawing in the corresponding channel is also prohibited.

6. **Spam Prohibited in Texts or Vocal Channels :**

> Any type of spam, whether is in texts or vocal chats, is strictly prohibited. Moreover, it is formally prohibited to spy a conversation of a group of peoples. The respect of privacy is essential, and what is discussed in the vocal chat have to stay confidential. We are counting on your carefullness and respect towards the members of this community.

7. **Respectfull Content :**

> Violent content, lewd or NSFW (nudity, sex, hyperviolence, etc.) is not tolerated, whether in the form of texts, pictures or links. We are counting on your judgment, in particulary because there is young members.

8. **Age Limits in Vocal Channels :**

> The people that we estimate to have less than 13 years old are not allowed to join vocal channels for safety measures.\n> A check can be carried out if there is a doubt.`);
        ENGRules.setImage("https://i.imgur.com/5N0j4rH.png");
        
        ENGPresentation.setDescription(`*The main goal is to be able to have fun while respecting the other members.
Make sure that everyone has a pleasant time in our server. This will ensure that our space remains nice and safe for everyone while taking into consideration the various sensitivities of our members. Thank you for your understanding and respect towards the others.
By respecting these rules, you are contributing to create an enjoyable and welcoming environment on the Slash Station. Thank you for your cooperation !*`);
        ENGPresentation.setImage("https://i.imgur.com/cOX8np9.png");
        ENGPresentation.setColor("fcb6cf");
        ENGPresentation.setFooter({ text: "🦀Off to the crab dance !" });

        // message.channel.send({ content: ":arrow_down: Veuillez lire les règles !", embeds: [FRRules, FRPresentation] });
        message.channel.send({ content: ":arrow_down: Please, read the rules !", embeds: [ENGRules, ENGPresentation] });
        // message.channel.send({ embeds: [LangEmbed] });
        // // message.channel.send({ embeds: [Separate] });
        // message.channel.send({ content: ":arrow_down: Veuillez lire les règles" });
        // message.channel.send({ content: "" });

        let order = [Separate, FREmbed, Separate, ENGEmbed, Separate];
        // let i = 0;
        // setInterval(() => {
        //         if (i > (order.length-1)) return;
        //         message.channel.send({ embeds: [order[i]] });
        //         i++;
        // }, 2000);
    }
}
