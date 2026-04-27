const { REST, Routes } = require('discord.js');
const dotenv = require('dotenv');
dotenv.config();

const rest = new REST().setToken(process.env.TOKEN);

// ...

// for guild-based commands
// rest.put(Routes.applicationGuildCommands(process.env.CLIENT, process.env.GUILD), { body: [] })
// 	.then(() => console.log('Successfully deleted all guild commands.'))
// 	.catch(console.error);

// for global commands
rest.put(Routes.applicationCommands(process.env.CLIENT), { body: [] })
	.then(() => console.log('Successfully deleted all application commands.'))
	.catch(console.error);
