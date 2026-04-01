require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5005; // Using 5005 to avoid conflicts with Vyshnav/Krish

// --- Middleware ---
// Allows the frontend to talk to the backend without getting blocked
app.use(cors()); 
// Allows the server to understand JSON data sent from the form
app.use(express.json()); 

// --- Database Connection ---
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✨ MongoDB Connected: Joplin Database Online'))
    .catch(err => console.error('Database Connection Error:', err));

// --- Data Blueprint (Schema) ---
const messageSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true },
    date: { type: Date, default: Date.now }
});

const Message = mongoose.model('Message', messageSchema);

// --- API Routes ---
// This is the endpoint the frontend will send data to
app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, message } = req.body;

        // Create a new message using the blueprint
        const newMessage = new Message({ name, email, message });
        
        // Save it to MongoDB
        await newMessage.save();

        res.status(200).json({ success: true, message: 'Message successfully transmitted.' });
    } catch (error) {
        console.error('Transmission Error:', error);
        res.status(500).json({ success: false, message: 'Server error. Please try again later.' });
    }
});

// --- Boot Up ---
app.listen(PORT, () => {
    console.log(`🌌 Aurora Server running on http://localhost:${PORT}`);
});