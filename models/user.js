const mongoose = require("mongoose");
const schema= mongoose.Schema;

const UserSchema = new schema({
    name: {
        type: String,
        required: true
    },
    age: Number,
    favoriteFoods: [ String ],
});

const User = mongoose.model("user", UserSchema);
module.exports= User;