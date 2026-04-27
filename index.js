const fs = require('fs');
const path = require('node:path');
const { Client, Collection, IntentsBitField, Partials } = require('discord.js');
const logs = require('discord-logs');
const intents = new IntentsBitField(3276799);
const dotenv = require('dotenv');
dotenv.config();

const bot = new Client({intents, partials: [ Partials.Channel, Partials.GuildMember, Partials.GuildScheduledEvent, Partials.Message, Partials.Reaction, Partials.ThreadMember, Partials.User ] });
logs(bot);

bot.commands = new Collection();
bot.cooldowns = new Collection();
bot.msg_cd = [];
bot.color = "7CB2FF";

const foldersPath = path.join(__dirname, 'commandes');
const commandFolders = fs.readdirSync(foldersPath);

for (const folder of commandFolders) {
	const commandsPath = path.join(foldersPath, folder);
	const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
	for (const file of commandFiles) {
		const filePath = path.join(commandsPath, file);
		const command = require(filePath);
		if ('data' in command && 'execute' in command) {
			bot.commands.set(command.data.name, command);
		} else {
			console.log(`[WARNING] La commande liée à ${filePath} ne possède pas de propriété "data" or "execute".`);
		}
	}
}

const eventsPath = path.join(__dirname, 'events');
const eventFiles = fs.readdirSync(eventsPath).filter(file => file.endsWith('.js'));

for (const file of eventFiles) {
	const filePath = path.join(eventsPath, file);
	const event = require(filePath);
	if (event.once) {
		bot.once(event.name, (...args) => event.execute(...args));
	} else {
		bot.on(event.name, (...args) => event.execute(...args));
	}
}

bot.login(process.env.TOKEN);
