let express = require("express")
let mongoose = require("mongoose")
let cors = require("cors")

let app = express()
let routes = require("./routes/contact.routes")

require("dotenv").config() // to read env variables

app.use(cors());  // to enable connection between frontend and backend
app.use(express.json()); // to automatically parse the incoming json (req.body)

app.use("/api/contact",routes)


// test
app.get("/", (req, res) => res.json({ message: "Portfolio API running" }));



mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log(`server started at ${process.env.PORT} and mongo db connected`) 
        app.listen(process.env.PORT)
    })
    .catch(err=>console.error(err))