const loadDb = require('../deploy-mysql');
const getLevel = require('./getLevel');


module.exports = async (author, xp) => {
    let db = await loadDb();
    let levels = (await db.execute(`SELECT * FROM activite WHERE actId="${author.id}"`)).at(0);
    let newLevel = false;
    let user = levels[0];
    let currentXp = await getLevel(author);
    let don = user.actXp + xp;
    await db.execute(`UPDATE activite SET actXp="${don}" WHERE actId="${author.id}"`);
    let newXp = await getLevel(author);
    if (currentXp !== newXp) newLevel = true;

    return newLevel;
}
