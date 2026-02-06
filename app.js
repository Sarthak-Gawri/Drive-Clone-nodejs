const express=require("express");

const userRouter=require("./routes/user.routes")
 
const dotenv=require('dotenv');
dotenv.config();

const app=express();

const indexRouter=require("./routes/index.routes")//index routes

const connectToDB=require('./config/db')
connectToDB();

const cookieParser=require("cookie-parser")
app.use(cookieParser())

//Accquring Multer
const upload = require('./config/multer.config')

app.use(express.json());
app.use(express.urlencoded({extended:true}))

const supabase = require('./config/supabase')

console.log("Supabase connected successfully");

app.set('view engine','ejs');

// app.get('/',(req,res)=>{
//     res.render('index');
// })
app.use('/user',userRouter);
app.use("/",indexRouter);


//Temprorily adding the upload-file route here

// app.get('/upload-file', (req, res) => {
//   res.render('home');
// })

// app.use('/',indexRouter)

app.listen(3000,()=>{
    console.log("Server Started on port 3000");
})


