const express=require('express');
const app=express();

const jwt= require('jsonwebtoken');
const bcrypt=require('bcrypt');
const db=require('./config/mongoose-connection');
const  ownersRouter=require('./routes/ownersRouter');
const usersRouter=require('./routes/usersRouter');
const productsRouter=require('./routes/productsRouter');
const cookieparser=require('cookie-parser');
const path=require('path');
app.use(cookieparser());
app.use(express.json());
app.use(express.static(path.join(__dirname,'public')));
app.set("view engine",'ejs');
app.use('/owners',ownersRouter);
app.use("/users",usersRouter);
app.use("/products",productsRouter);
