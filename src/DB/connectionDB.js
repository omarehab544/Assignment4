const mysql = require("mysql2/promise");

let db = mysql.createPool({
    host: "127.0.0.1",
    port:"3307",
    user: "root",
    password: "root",
    database: "assignment4",
    waitForConnections:true,
    queueLimit:0,
    connectionLimit:4
  });

async function connectDB(app,port) {
try{

 const [result]=await db.execute("select 1+1 as result")
  
  console.log("DB is connected");

  app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

} catch(error){
    console.log("Failed to connect",error);
}
}

module.exports = { connectDB, db };