const express = require('express');
const mongoose = require('mongoose'); // Added this!
const cors = require('cors');
const connectDB = require('./db');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors()); 
app.use(express.json()); 

// 1. Connect Database
connectDB();

// 2. Define the Enquiry Schema
const enquirySchema = new mongoose.Schema({
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    sourcePage: { type: String, default: "General" },
    company: String,
    service: String,
    location: String,
    quantity: String,
    websiteUrl: String,
    message: String,
    status: { type: String, default: "New" },
    createdAt: { type: Date, default: Date.now }
});

const Enquiry = mongoose.model('Enquiry', enquirySchema);

// 3. API ROUTES

// POST: Receive enquiry from Website Forms
app.post('/api/enquiry', async (req, res) => {
    try {
        const newEnquiry = new Enquiry(req.body);
        await newEnquiry.save();
        res.status(201).json({ success: true, message: "Enquiry Saved to Nexrora Panel" });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
});

// GET: Fetch all enquiries for Admin Dashboard
app.get('/api/admin/enquiries', async (req, res) => {
    try {
        const enquiries = await Enquiry.find().sort({ createdAt: -1 });
        res.json(enquiries);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch data" });
    }
});

// DELETE: Consolidated Route (matches the ID in your Admin JS)
app.delete('/api/admin/enquiries/:id', async (req, res) => {
    try {
        const deleted = await Enquiry.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ error: "Lead not found" });
        res.status(200).json({ message: "Lead deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: "Server error during deletion" });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Nexrora Server running on http://localhost:${PORT}`));