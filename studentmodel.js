const sequelize = require('sequelize');
const db=require("./db")


const student = db.define('student',{
    id:{
        type:sequelize.INTEGER,
        autoIncrement:true,
        primaryKey:true,
        allowNull:false
    },
    name:{ 
        type:sequelize.STRING,
        allowNull:false 
    },
    price:{
        type:sequelize.FLOAT,
        allowNull:false,
    },
    description:{
        type:sequelize.STRING,
        allowNull:true,
    }
});

db.sync()
.then(()=>{
    console.log('stud table created successfully!');
})
.catch(err=>{
    console.error('stud  not create table :',err);
});

module.exports= student;