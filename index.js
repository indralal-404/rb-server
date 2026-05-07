//import json server
const jsonServer= require('json-server')
//create a server for rb-server
const rBServer = jsonServer.create()
//create a path for json file
const router = jsonServer.router('db.json')
//middleware
const middilware = jsonServer.defaults()


//server port number
const PORT = 5000

//use middilware , router , port
rBServer.use(middilware)

rBServer.use(router)

rBServer.listen(PORT,()=>{
    console.log(`rb-server started running at PORT : ${PORT}`);
    
})