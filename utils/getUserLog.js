const markdown = require("./markdown");

module.exports = (user) => {
    return `${user.displayName} (${user.username})\n${markdown(`ID: ${user.id}`, 'code')}`;
}