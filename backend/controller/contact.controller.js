let contact = require("../models/contact.model")

let submitContact = async (req,res) => { 
    try {
        let { name, email, message } = req.body  

        if (!name || !email || !message) { 
            return res.status(400).json({error:"All fields are required"})
        }

        let resp = await contact.create({ name, email, message })
        res.status(201).json({succsess:true,data:resp})
    }
    catch (err) { 
    res.status(500).json({ error: "Server error. Please try again." });
    }
}


let getContacts = async (req,res) => { 
    try {
        let resp = await contact.find().sort({ createdAt: -1 })
        res.status(201).json({success:true,data:resp})
    }
    catch (err) { 
    res.status(500).json({ error: "Server error. Please try again." });
    }
}



module.exports = {submitContact,getContacts}