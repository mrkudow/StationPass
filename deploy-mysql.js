const mysql = require('mysql2/promise');

module.exports = async () => {
    const db = await mysql.createConnection({
        host: "db-dtx-02.sparkedhost.us",
        port: 3306,
        user: "u117213_PLG4Io36Da",
        password: "75zeci5V4K.klGqONDNA.IYI",
        database: "s117213_test"
    });

    return db;
}
