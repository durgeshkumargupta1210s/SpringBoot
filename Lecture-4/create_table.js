import { getClient } from "./utils.js";

async function createTable() {
   // users

   const userTable=`
   CREATE TABLE users(
     id SERIAL PRIMARY KEY,
     name VARCHAR(100) NOT NULL,
     email VARCHAR(100) UNIQUE NOT NULL,
     password VARCHAR(100) NOT NULL,
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );`

   const client=await getClient();
   await client.query(userTable);
   console.log("table user is created");

   // todos

   const todoTable=`CREATE TABLE todos(
     id SERIAL PRIMARY KEY,
     title TEXT NOT NULL,
     description TEXT,
     user_id INTEGER  REFERENCES users(id) ,
     done BOOLEAN DEFAULT FALSE
   );`
    await client.query(todoTable);
    console.log("table todo is created");
    console.log("all table created successfully");

}

createTable();