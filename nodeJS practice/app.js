// lecture from telusko

var http = require('http')

http.createServer(function(req,res){

    res.write("WELCOME BACK !!");
    res.end();
}).listen(8080,()=>{
    console.log("Server is running over  port 8080");
})


