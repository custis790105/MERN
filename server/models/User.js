const mongoose = require("mongoose");
const { nanoid } = require('nanoid');

const userSchema = new mongoose.Schema({
    _id: {
        type: String,
        required: true,
        default: () => nanoid(),  // 需要包装在函数中
    },
    userName: {
        type: String,
        required: true,
    },
    birthDate: {
        type: Date,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model("User", userSchema);
