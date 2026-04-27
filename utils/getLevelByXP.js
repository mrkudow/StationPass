const requireXP = require("./requireXP");

module.exports = (exp) => {
    let level = 1;
    let requiredExp = requireXP(level);

    while (exp >= requiredExp) {
        level++;
        requiredExp = requireXP(level);
    }

    return level;
}
