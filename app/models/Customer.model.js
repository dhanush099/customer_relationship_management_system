// app/models/Customer.model.js
const mongoose = require('mongoose');
const customerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    contact_info: {
        email: { type: String, unique: true },
        phone: String
    },
    status: {
        type: String,
        enum: ['Active', 'Lead', 'Inactive'],
        default: 'Lead'
    },
    // Optional: link to the user who created/owns this customer record
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User' 
    }
}, { timestamps: true });

module.exports = mongoose.model('Customer', customerSchema);