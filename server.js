const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const transporter = nodemailer.createTransport({
  service: 'gmail', // or your email provider
  auth: {
    user: 'leelamanoharreddyvajrala@gmail.com',
    pass: 'rjiy dnvb wang xqlt'
  }
});

app.post('/send-story', async (req, res) => {
  const { story, senderName, ...data } = req.body;
  await transporter.sendMail({
    from: 'leelamanoharreddyvajrala@gmail.com',
    to: 'leelamanoharreddyvajrala@gmail.com',
    subject: 'New Story Submission',
    html: `<h1>New Story from ${senderName}</h1><p>${story}</p>`
    html: '<h2>Dedicated to ${receiverName}</h2>'
  });
  res.json({ success: true });
});


app.listen(3001);
