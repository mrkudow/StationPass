const loadDb = require("./deploy-mysql");

let command = async () => {
    let db = await loadDb();
    let request = await db.execute(`CREATE TABLE cooldowns (user VARCHAR(32), type VARCHAR(30), moment VARCHAR(255))`);
    // let users = users_q.splice(0, users_q.length - 1);
};

command();