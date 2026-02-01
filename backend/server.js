const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const connectDB = require('./db');
const mongoose = require('mongoose');

const app = express();
const PORT = 5000;

// Connect to MongoDB
connectDB();

// Define Mongoose schemas and models
const CertificateSchema = new mongoose.Schema({
  studentName: String,
  certificateId: String,
  verified: Boolean,
  createdAt: { type: Date, default: Date.now },
});

const Certificate = mongoose.model('Certificate', CertificateSchema);

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.get('/api/metrics', async (req, res) => {
  try {
    const totalCertificates = await Certificate.countDocuments();
    const pendingVerifications = await Certificate.countDocuments({ verified: false });
    const activeStudents = await Certificate.distinct('studentName').then(names => names.length);

    res.json({
      totalCertificates,
      pendingVerifications,
      activeStudents,
      recentUploads: 0, // Placeholder for now
    });
  } catch (error) {
    console.error('Error fetching metrics:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

app.get('/api/recent-activity', async (req, res) => {
  try {
    const recentActivity = await Certificate.find().sort({ createdAt: -1 }).limit(10);
    res.json(recentActivity);
  } catch (error) {
    console.error('Error fetching recent activity:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});