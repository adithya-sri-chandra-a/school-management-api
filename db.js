const mysql = require("mysql2");

const db = mysql.createConnection({
host: "localhost",
user: "root",
password: "Adithya@12",
database: "school_management"
});

db.connect((err) => {
if(err){
console.log("Database error",err);
}else{
console.log("MySQL Connected");
}
});

module.exports = db;