const express=require('express');
const cors=require('cors');
const app=express();
const mysql=require('mysql2');
const db=mysql.createConnection({
    host:'localhost',
    user:'root', 
    password: //password of your sql,
    database: //database name
});
db.connect((err)=>{
    if(err){
        console.error('Error connecting to the database:', err);
    } else {
        console.log('Connected to the MySQL database');
    }
});
app.use(cors());
app.use(express.json());
app.get('/',(req,res)=>{
    // res.send('welcome to the To-Do List App');
    db.query('select * from todos',(err,result)=>{
        if(err){
            console.log('Error fetching todo items:', err);
            // res.status(500).send('Error fetching todo items');
        } else {
            console.log('Fetched todo items successfully', result);
        }
        res.send(result);
    });
});
app.post('/todos',(req,res)=>{
    console.log(req.body);
    db.query(`insert into todos(itemdescription) values('${req.body.text}')`,(err,result)=>{
        if(err){
            console.log('Error inserting todo item:', err);
            return
        } else {
            console.log('created todo item successfully');
        }
    });
    res.send('Todo item created successfully' );
});
app.put('/edit',(req,res)=>{
    console.log('line 54',req.body);
    db.query(`update todos set itemdescription='${req.body.itemdescription}' where ID=${req.body.ID}`,(err,result)=>{
        if(err){
            console.log('Error inserting todo item:', err);
            return
        } else {
            console.log('updated todo item successfully');
        }
    });

    res.send('Todo item updated successfully');
})
app.delete('/del',(req,res)=>{
    console.log('line 1',req.body);
    db.query(`delete from todos where ID=${req.body.ID}`,(err,result)=>{
        if(err){
            console.log('Error deleting todo item:', err);
            return
        } else {
            console.log('deleted todo item successfully');
        }
    });
    res.send('Todo item deleted successfully');
});
app.listen(3000,()=>{
    console.log('Server is running on port 3000');
})