const loadDb = require('../deploy-mysql');
const getLevel = require('./getLevel');
const requireXP = require('./requireXP');

module.exports = async (author) => {
    let db = await loadDb();
    let users = (await db.execute(`SELECT * FROM activite WHERE actId="${author.id}"`)).at(0);
    let user = users[0];
    let currentLevel = await getLevel(author);
    let requiredExp = requireXP(currentLevel);
    let currentExp = user.actXp;

    if (currentLevel === 1) {
        return (currentExp / requiredExp) * 100;
    } else {
        let previousLevelExp = requireXP(currentLevel - 1);
        return ((currentExp / previousLevelExp) / (requiredExp - previousLevelExp)) * 100;
    }
}
