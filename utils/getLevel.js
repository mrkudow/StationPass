const loadDb = require('../deploy-mysql');
const requireXP = require('./requireXP');


module.exports = async (author) => {
    let db = await loadDb();
    let levels = (await db.execute(`SELECT * FROM activite WHERE actId="${author.id}"`)).at(0);
    let user = levels[0];
    let exp = user.actXp;
    let level = 1;
    
    let requiredExp = requireXP(level);

    while (exp >= requiredExp) {
        level++;
        requiredExp = requireXP(level);
    }

    return level;
}
