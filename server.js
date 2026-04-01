require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path'); // Required for routing files

const app = express();
const PORT = process.env.PORT || 5005; 

// --- Middleware ---
app.use(cors()); 
app.use(express.json()); 

// --- FRONTEND INTEGRATION ---
// This acts as the bridge. It tells the backend engine to also serve 
// the HTML, CSS, and JS files located in this same folder to the browser.
app.use(express.static(__dirname));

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

// --- API Route (Form Processing) ---
app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, message } = req.body;
        
        const newMessage = new Message({ name, email, message });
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