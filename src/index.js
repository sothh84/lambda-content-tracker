require("dotenv").config();

const { loadDatabase } = require("./database");
const { trackMessage } = require("./tracker");
const { handleCommand } = require("./commands");

let database = loadDatabase();

const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ],
});

client.once("clientReady", () => {
    console.log(`✅ Bot is online: ${client.user.tag}`);
});

client.on("messageCreate", (message) => {

    if (message.author.bot) return;

    handleCommand(message, database);

    trackMessage(message, database);

});

client.login(process.env.DISCORD_TOKEN);