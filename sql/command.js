const loadDb = require("../deploy-mysql");

let command = async () => {
    const db = await loadDb();
    await db.execute(`CREATE TABLE guilds (gId varchar(32))`)
};

command();