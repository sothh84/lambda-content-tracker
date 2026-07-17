function handleCommand(message, database) {

    const userId = message.author.id;
    const command = message.content.trim().toLowerCase();

    // ===== !stats =====
    if (command === "!stats") {

        const user = database[userId];

        const total = user
            ? user.contents.length
            : 0;

        message.reply(
            `📊 Your Statistics\n\nTotal Contents: ${total}`
        );

        return;
    }

    // ===== !leaderboard =====
    if (command === "!leaderboard") {

        const users = Object.values(database);

        if (users.length === 0) {
            message.reply("❌ Database đang trống.");
            return;
        }

        users.sort((a, b) => b.contents.length - a.contents.length);

        let text = "🏆 **Lambda Leaderboard**\n\n";

        users.slice(0, 10).forEach((user, index) => {

            text += `${index + 1}. ${user.displayName} — ${user.contents.length} contents\n`;

        });

        message.reply(text);

        return;
    }

}

module.exports = {
    handleCommand
};