const fs = require("fs");

const FILE_NAME = "data.json";

function loadDatabase() {

    if (!fs.existsSync(FILE_NAME)) {
        return {};
    }

    return JSON.parse(fs.readFileSync(FILE_NAME, "utf8"));

}

function saveDatabase(database) {

    fs.writeFileSync(
        FILE_NAME,
        JSON.stringify(database, null, 2)
    );

}

function getUser(database, userId, username) {

    if (!database[userId]) {

        database[userId] = {
            username: username,
            displayName: username,
            contents: []
        };

    }

    return database[userId];

}

module.exports = {
    loadDatabase,
    saveDatabase,
    getUser
};