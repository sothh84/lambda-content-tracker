const { saveDatabase, getUser } = require("./database");

function trackMessage(message, database) {

    // Bỏ qua tin nhắn của bot
    if (message.author.bot) return;

    // Lấy tất cả link trong tin nhắn
    const links = message.content.match(/https?:\/\/\S+/g);

    if (!links) return;

    const userId = message.author.id;
    const username = message.author.username;
    const displayName = message.member?.displayName || username;

    // Lấy hoặc tạo user trong database
    const user = getUser(database, userId, username);

    // Cập nhật thông tin mới nhất
    user.username = username;
    user.displayName = displayName;

    console.log("==================================");
    console.log("User:", username);

    links.forEach(link => {

        console.log("Link:", link);

        // Kiểm tra link đã tồn tại chưa
        if (!user.contents.includes(link)) {

            console.log("✅ Saved");

            user.contents.push(link);

        } else {

            console.log("⚠️ Duplicate");

        }

    });

    saveDatabase(database);

    console.log("==================================");

}

module.exports = {
    trackMessage
};