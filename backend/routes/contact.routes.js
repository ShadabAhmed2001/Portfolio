let express = require("express")

let router = express.Router()

let { submitContact, getContacts } = require("../controller/contact.controller")

router.post("/", submitContact)
router.get("/",getContacts)


module.exports=router