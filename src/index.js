import { Client, IntentsBitField } from "discord.js"
import { configDotenv } from "dotenv";

configDotenv();

const client = new Client({
    intents: [
        IntentsBitField.Flags.Guilds,
        IntentsBitField.Flags.GuildMembers,
        IntentsBitField.Flags.GuildMessages,
        IntentsBitField.Flags.MessageContent,
    ]
});

client.on('clientReady', (c) => { 
    console.log(`${c.user.tag} is running.`);
});

client.on('messageCreate', (message) => {
    console.log(message);
});

client.login(process.env.TOKEN);