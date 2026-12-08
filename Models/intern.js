
const mongoose = require("mongoose");

const internSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    department: {
        type: String,
        required: true
    },

    dateRegistered: {
        type: Date,
        default: Date.now
    }
});

const Intern = mongoose.model("Intern", internSchema);

module.exports = Intern;
