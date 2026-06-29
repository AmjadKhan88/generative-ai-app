import express from 'express'
import ejs from 'ejs'
import cors from 'cors'
import userRoutes from './routes/user.routes.js';
import expressLayouts  from 'express-ejs-layouts';
// import 'dotenv.config'

const port = 3000;

const app = express();

app.use(cors({origin:"*"}));

// Set EJS as the view engine
app.set('view engine', 'ejs');
// Set the views directory (optional - defaults to 'views')
app.set('views', './views');
app.use(expressLayouts);
// Set default layout
app.set('layout', 'layouts/main');
app.use(express.static('public'));

app.use(express.json());

app.use((req, res, next) => {
    res.locals.path = req.path;
    next();
});
app.get("/",(req,res)=> {
    res.render("index",{title:'Home page'});
})

app.get("/login",(req,res)=> {
    res.render("pages/login");
})

app.get("/generate",(req,res)=> {
    res.render("pages/generater");
})

app.use("/api/user",userRoutes);





app.listen(port,()=> {
    console.log("Your server is live on port "+ port)
})