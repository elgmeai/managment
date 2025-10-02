const express = require("express");
require('dotenv').config();
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
const User = require("./models/user");
const adminToUserRouter = require("./router/admin/adminToUser");
const adminToCampRouter = require("./router/admin/adminToCamp");
const app = express();
const cors = require('cors');
const { createServer } = require('node:http');
const { Server } = require('socket.io');


const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // علشان Flutter يقدر يتصل
  },
});

// Middleware
app.use(express.json());
app.use(cors());
app.use('/adminToUserRouter', adminToUserRouter);
app.use('/adminToCampRouter', adminToCampRouter);

// اتصال بقاعدة البيانات
mongoose.connect("mongodb+srv://purchasingDepartment:x09kGjAFkDnxNXxF@cluster0.x8dhejt.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
  .then(() => console.log("DB Connected"))
  .catch(err => console.error(err));



// 2- المستخدم يفتح اللينك ويحدد الباسورد
app.post("/set-password/:token", async (req, res) => {
  try {
    const { password } = req.body;
    const { token } = req.params;

    const decoded = jwt.verify(token, "SECRET_KEY");
    const user = await User.findById(decoded.id);

    if (!user) return res.status(400).json({ msg: "User not found" });

    const hashed = await bcrypt.hash(password, 10);
    user.password = hashed;
    await user.save();

    res.json({ msg: "Password set successfully" });

  } catch (err) {
    console.error(err);
    res.status(400).json({ msg: "Invalid or expired token" });
  }
});


const orders =[];

//socket io
io.on('connection', (socket) => {
  
  console.log('a user connected');
  console.log(socket.id);
  socket.on("getallList",()=>{
    socket.emit("newRequestFromCamp", orders);
  });
  socket.emit("newRequestFromCamp", orders);
  socket.on("addRequestFromCamp", async (arg) => {
   const counter = require("./models/counter")
   const doc = await counter.findOneAndUpdate(
  { name: 'orders' },      // اختار document باسم 'orders'
  { $inc: { number: 1 } },    // زود الحقل seq بواحد
  { new: true, upsert: true } // new: رجّع الـ document بعد التعديل
                                 // upsert: لو مش موجود، اعمل واحد جديد
);  
    arg["numberOrder"] =doc.number;
    console.log(arg); 
    orders.push(arg);
    io.emit("newRequestFromCamp", orders);
  });
});
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log('server running at http://localhost:5000');
});
