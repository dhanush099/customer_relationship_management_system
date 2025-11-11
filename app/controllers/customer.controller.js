// app/controllers/customer.controller.js
const Customer = require('../models/Customer.model');

// --- Create (POST /api/customers) ---
exports.createCustomer = async (req, res) => {
    try {
        // Ensure the owner field is set to the currently logged-in user
        const newCustomer = new Customer({
            ...req.body,
            owner: req.user.id // ID attached by auth.middleware
        });
        const savedCustomer = await newCustomer.save();
        res.status(201).json(savedCustomer);
    } catch (error) {
        // Simple error handling: check for required fields, etc.
        res.status(400).json({ message: 'Failed to create customer.', error: error.message });
    }
};

// --- Read All (GET /api/customers) ---
exports.getCustomers = async (req, res) => {
    try {
        // Find customers owned by the logged-in user (simple data segregation)
        const customers = await Customer.find({ owner: req.user.id }).select('-owner'); 
        res.json(customers);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching customers.' });
    }
};

// --- Read One (GET /api/customers/:id) ---
exports.getCustomerById = async (req, res) => {
    try {
        const customer = await Customer.findOne({ 
            _id: req.params.id, 
            owner: req.user.id 
        });

        if (!customer) {
            return res.status(404).json({ message: 'Customer not found.' });
        }
        res.json(customer);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching customer.', error: error.message });
    }
};

// --- Update (PATCH /api/customers/:id) ---
exports.updateCustomer = async (req, res) => {
    try {
        const updatedCustomer = await Customer.findOneAndUpdate(
            { _id: req.params.id, owner: req.user.id }, // Find by ID and Owner
            req.body,
            { new: true, runValidators: true } // Return the updated document
        );

        if (!updatedCustomer) {
            return res.status(404).json({ message: 'Customer not found or access denied.' });
        }
        res.json(updatedCustomer);
    } catch (error) {
        res.status(400).json({ message: 'Update failed.', error: error.message });
    }
};

// --- Delete (DELETE /api/customers/:id) ---
exports.deleteCustomer = async (req, res) => {
    try {
        const result = await Customer.findOneAndDelete({ 
            _id: req.params.id, 
            owner: req.user.id 
        });

        if (!result) {
            return res.status(404).json({ message: 'Customer not found or access denied.' });
        }
        res.json({ message: 'Customer successfully deleted.' });
    } catch (error) {
        res.status(500).json({ message: 'Deletion failed.' });
    }
};