require("dotenv").config();
const fs = require("fs");
let database = {};

if (fs.existsSync("data.json")) {
    database = JSON.parse(fs.readFileSync("data.json", "utf8"));
}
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

    // Bỏ qua tin nhắn của bot
    if (message.author.bot) return;

    const links = message.content.match(/https?:\/\/\S+/g);

    if (!links) return;

    const username = message.author.username;

    if (!database[username]) {
        database[username] = [];
    }

    console.log("==================================");
    console.log("User:", username);

    links.forEach(link => {
        console.log("Link:", link);

        console.log("Database trước khi kiểm tra:");
console.log(database[username]);

if (!database[username].includes(link)) {
    console.log(">>> Đây là link mới");

    database[username].push(link);

} else {

    console.log(">>> Đây là link trùng");

}
    });

    fs.writeFileSync(
        "data.json",
        JSON.stringify(database, null, 2)
    );

    console.log("Database:", database);
    console.log("==================================");

});
client.login(process.env.DISCORD_TOKEN);