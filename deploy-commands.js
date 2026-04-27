const { REST, Routes } = require('discord.js');
const dotenv = require('dotenv');
dotenv.config();
const fs = require('node:fs');
const path = require('node:path');

const commands = [];
const foldersPath = path.join(__dirname, 'commandes');
const commandFolders = fs.readdirSync(foldersPath);

for (const folder of commandFolders) {
	const commandsPath = path.join(foldersPath, folder);
	const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
	for (const file of commandFiles) {
		const filePath = path.join(commandsPath, file);
		const command = require(filePath);
		if ('data' in command && 'execute' in command) {
			commands.push(command.data.toJSON());
		} else {
			console.log(`[ATTENTION] La commande liée à ${filePath} ne possède pas de propriété "data" or "execute".`);
		}
	}
}

const rest = new REST().setToken(process.env.TOKEN);

(async () => {
	try {
		console.log(`Actualisation de ${commands.length} (/) commandes.`);

		const data = await rest.put(
			Routes.applicationCommands(process.env.CLIENT),
			{ body: commands },
		);

		console.log(`${data.length} (/) commands ont été rechargés.`);
	} catch (error) {
		console.error(error);
	}
})();
