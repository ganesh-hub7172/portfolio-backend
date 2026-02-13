const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// 🔹 Replace this later with your MongoDB Atlas connection string
mongoose.connect("mongodb://127.0.0.1:27017/portfolioDB");

// Create schema
const messageSchema = new mongoose.Schema({
    name: String,
    email: String,
    message: String
});

// Create model
const Message = mongoose.model("Message", messageSchema);

// Create route
app.post("/contact", async (req, res) => {
    const newMessage = new Message(req.body);
    await newMessage.save();
    res.json({ message: "Message saved successfully!" });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
