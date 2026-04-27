const markdown = require("./markdown");

module.exports = (chan) => {
    return `${chan}\n${markdown(`ID: ${chan.id}`, 'code')}`;
}