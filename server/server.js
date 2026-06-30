const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Basic endpoint to handle contact form submissions
app.post('/api/enquiry', (req, res) => {
  const { name, email, phone, message } = req.body;

  console.log('Received Enquiry:');
  console.log(`Name: ${name}`);
  console.log(`Email: ${email}`);
  console.log(`Phone: ${phone}`);
  console.log(`Message: ${message}`);

  // In a real scenario, we would send an email using nodemailer or similar,
  // or log this to a database. For now, we log it and send a success response.
  
  res.status(200).json({ success: true, message: 'Enquiry received successfully.' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
