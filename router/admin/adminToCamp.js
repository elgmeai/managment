const express = require("express");
const jwt = require("jsonwebtoken");
const adminToCampRouter = express.Router();
const nodemailer = require("nodemailer");
const Camp = require("../../models/camp_model");
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "purchasingDepartment2000@gmail.com",
    pass: "ybyj qcwu cump vtra" // استخدم App Password مش الباسورد العادي
  }
});

// 1- الأدمن يضيف مستخدم جديد
adminToCampRouter.post("/add-camp", async (req, res) => {
  try {
    const { name, email ,type } = req.body;

    const exist = await Camp.findOne({ email });
    if (exist) return res.status(400).json({ msg: "User already exists" });

    const camp = new Camp({ email, name });
    await camp.save();

    // إنشاء توكن مؤقت صالح 1 ساعة
    const token = jwt.sign({ id: camp._id }, "SECRET_KEY");

    // اللينك اللي هيتبعت
    const link = `http://localhost:60565/?token=${token}&email=${email}&type=${type}`;
     const htmlContent = `
    <div style="font-family: Arial, sans-serif; direction: rtl; text-align: center; padding: 20px;">
      <h2 style="color: #333;">مرحباً بك في تطبيقنا 🎉</h2>
      <p style="font-size: 15px; color: #555;">
        تم إنشاء حسابك بنجاح. الرجاء تعيين كلمة المرور الخاصة بك للتمكن من تسجيل الدخول.
      </p>
      
      <a href="http://localhost:60565/?token=${token}&email=${email}&type=${type}" 
         style="background-color: #1976D2; color: white; padding: 12px 24px;
                text-decoration: none; border-radius: 8px; font-size: 16px;
                display: inline-block; margin-top: 15px;">
        تعيين كلمة المرور
      </a>

      <p style="margin-top: 20px; font-size: 13px; color: #777;">
        إذا لم تكن أنت من قام بإنشاء الحساب، يمكنك تجاهل هذه الرسالة.
      </p>
    </div>
  `;

    // إرسال الإيميل
    await transporter.sendMail({
      from: 'purchasingDepartment2000@gmail.com',
      to: email,
      subject: "Set your password",
      text: `Hello ${name}, please set your password using this link: ${link}`,
      html: htmlContent
    });

    res.json({ msg: "User added and email sent" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = adminToCampRouter;