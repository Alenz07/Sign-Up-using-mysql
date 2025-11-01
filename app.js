const db = require("./utils/database")
const express = require("express");
const mysql = require("mysql2"); 
const path = require("path")
const app = express();
const post = require("./routes/users")

app.use(express.json());
app.use(express.static("public"))
app.use("/auth",post)
app.get("/", (req, res) => {

res.sendFile(path.join(__dirname,"/views","/index.html"))
});
async function listen(){
  try {
    const sync = await  db.sync({ force: false })
    app.listen(2000, () => {
      console.log("✅ Server is running on http://localhost:2000")})
  } 
  catch (error) {
    console.log(error)
  }
 } listen()