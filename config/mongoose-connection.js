const mongoose = require('mongoose');
const config=require("config");
const debgr=require("debug")("development:mongoose");
mongoose
.connect(`${config.get("MONGODB URI")}/BAGnos`)
.then(function(){
    debgr("connected to database");
})
.catch(function(err){
    debgr(err);
})
module.exports = mongoose.connection;


//debgr is a function that is used to log messages to the console. It is a part of the debug library, which is a popular library for logging in Node.js applications. The debug library allows you to create namespaces for your logs, which can be enabled or disabled based on the environment. In this case, the namespace is "development:mongoose", which means that the logs will only be shown when the environment variable DEBUG is set to "development:mongoose".

//To enable the logs, you can set the environment variable DEBUG to "development:mongoose" before running your application. For example, you can run the following command in your terminal:
//DEBUG=development:mongoose node index.js
//This will enable the logs for the mongoose connection. You should see the message "connected to database" in your console when the connection is successful. If there is an error, it will be logged to the console as well.


//config package is used to manage configuration settings for your application. It allows you to define different configurations for different environments (e.g., development, production) and access them in a consistent way throughout your application. In this code snippet, the config package is used to retrieve the MongoDB URI from the configuration file (development.json) and use it to establish a connection to the MongoDB database.
//In the development.json file, you would have a key-value pair like this:
//{
//    "MONGODB URI": "mongodb://127.0.0.1:27017/BAGnos"
//}
//This allows you to keep your database connection string separate from your code, making it easier to manage and change without having to modify your codebase. You can also have different configuration files for different environments (e.g., production.json) with different MongoDB URIs, and the config package will automatically load the appropriate configuration based on the environment you are running in.
//In summary, the config package is used to manage configuration settings for your application, and in this case, it is used to retrieve the MongoDB URI from the configuration file to establish a connection to the database.