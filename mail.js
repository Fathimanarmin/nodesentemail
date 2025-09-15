var nodemailer = require('nodemailer');

var transporter = nodemailer.createTransport({
    service:'gmail',
    auth:{
        user:'ayshashermin8@gmail.com',
        pass:'hgpijkcvpmmpyokn'
    }
});

var mailOptions = {
    from:'ayshashermin8@gmail.com',
    to:'fathimanermin6@gmail.com',
    subject:"Email send by Node.js",
    html:'<h1>Welcome</h1><p>That was easy!</p>'
}

transporter.sendMail(mailOptions,function(error,info){
    if(error){
        console.log(error);
    }else{
        console.log('email sent:'+info.response)
    }
})