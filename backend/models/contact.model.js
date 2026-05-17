let mongoose = require("mongoose")

let contactSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true
    },
    email: {
        type: String,
        required: [true, "Email is requried"],
        trim: true,
        lowercase: true
    },
    message: {
        type: String,
        required: [true, "Please enter message"],
        trim: true
    }
})

module.exports = mongoose.model("Contact", contactSchema)