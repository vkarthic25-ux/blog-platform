const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    productName:String,
    price:Number,
    userId:String,
    status:{
        type:String,
        default:"Placed"
    }
});

module.exports = mongoose.model("Order",orderSchema);