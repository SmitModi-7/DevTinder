// Getting mongoclient for database connection
const {mongoose} = require('mongoose')

// SQL   -            Tables      >> Rows      >> Columns
// NoSQL - Cluster >> Collections >> Documents >> Fields (A Cluster can have many database inside it)
async function dbconnect() {
    //returns a promise if connection is successfull or unsuccessfull
    await mongoose.connect(process.env.MONGO_URI)
}

module.exports = {dbconnect}
