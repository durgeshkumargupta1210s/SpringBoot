import { getClient } from "./utils.js";
async function insertData(){
    const userData=`
    INSERT INTO users(email,password,name) VALUES ($1,$2,$3) RETURNING *;
    `
    const userArr=['durgeshhhh@gmail.com','123456','durgesh']
    const client =await getClient()

    const response=await client.query(userData,userArr);
    console.log(response);

    // todos
    const todoData=`
    INSERT INTO todos (title, description, user_id, done) VALUES ($1, $2, $3,$4);`

    const todoArr=['learn pg-orm','pg-orm is very easy to learn',response.rows[0].id,false];
    const response2=await client.query(todoData,todoArr);
    console.log(response2);

}

insertData();
