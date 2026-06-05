const mysql = require("mysql2");
require("dotenv").config();

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "root",
  database: "muthu",
  waitForConnections: true,
  connectionLimit: 10
});

module.exports = db.promise();