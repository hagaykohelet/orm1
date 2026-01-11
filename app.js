import { Sequelize, DataTypes } from "sequelize";
import 'dotenv/config'

const sequelize = new Sequelize(process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASS,
    {
        host: process.env.DB_HOST,
        dialect: "mysql",
        logging: true,
    }
);

const Course = sequelize.define("Courses", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    hours: { type: DataTypes.INTEGER, allowNull: false },
    is_actibe: { type: DataTypes.BOOLEAN, defaultValue: true }
}
)

async function createTableAndTables(){
    try{
        await sequelize.authenticate()
        await sequelize.sync()
        console.log("database and table are created!");
    }   catch(err){
        console.log(err)
    }
}

async function addCourse(name, hours, is_active = true) {
    try{
        const user = await Course.create({name:name, hours:hours})
        console.log(`added course with id: ${user.id}`)
    }catch(err){
        console.log(err)
    }
}

async function getActiveCourse(){
    try{
        const [activeCourse] = await Course.findAll({where:{is_actibe:true}})
        console.log(activeCourse)
    }catch(err){
        console.log(err)
    }
}
getActiveCourse()