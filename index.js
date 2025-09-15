var express =require('express');
var http = require('http');
var path = require('path');
var nodemailer = require('nodemailer');
const { text } = require('stream/consumers');

var app = express();
var server = http.Server(app);
var port = 5000;

app.set("port",port);
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"page/index.html")));

//Routing
app.get("/",function(req,response){
    response.sendFile(path.join(__dirname,"page/index.html"));

})

app.post("/send_email",function(req,response){
    var from=req.body.from;
    var to=req.body.to;
    var subject=req.body.subject;
    var message=req.body.message;

    var transporter =nodemailer.createTransport({
        service:'gmail',
        auth:{
            user:'ayshashermin8@gmail.com' ,
            pass:'hgpijkcvpmmpyokn'    
          }

    });
    var mailOptions = {
    from:from,
    to:to,
    subject:subject,
    text:message
}

transporter.sendMail(mailOptions,function(error,info){
    if(error){
        console.log(error);
    }else{
        console.log('email sent:'+info.response)
    }
    response.redirect("/")
})

})

// initialize web server
server.listen(port,function(){
    console.log("starting server on port:"+port)
})