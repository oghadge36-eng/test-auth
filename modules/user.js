const mongoose = require('mongoose');

mongoose.connect("mongodb://localhost:27017/authapp");

const schema = mongoose.Schema({

    Username: String,
    email: String,
    password: String

})

module.exports = mongoose.model("user", schema);