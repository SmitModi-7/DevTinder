// Getting mongoclient for database connection
const {MongoClient} = require('mongodb')

//Getting variables from our environment
require('dotenv').config()

async function dbconnect(){
    //Does all the process parsing and all before connection is made
    const client = new MongoClient(process.env.MONGO_URI)
    try{
        //Actually connecting to the cluster
        await client.connect()
        //Connecting to Database inside the cluster

        const db_devtinder = client.db('DevTinder')
        const user = db_devtinder.collection('User')
        console.log("Connection Successfull")
    }
    catch(err) {
        console.log("Error connecting to databse: ",err.message)
    }
}

dbconnect();
