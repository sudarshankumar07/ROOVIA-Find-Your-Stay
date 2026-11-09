const mongoose = require("mongoose");
const schema = mongoose.Schema;

const listingSchema = new schema({
    title : {
        type : String,
        required : true
    },
    description :{
        type : String,
        required : true
    },
    image: {
    filename: {
        type: String,
        default: "listingimage"
    },
    url: {
        type: String,
        default: "https://raw.githubusercontent.com/ThimPressWP/demo-data/master/realpress/images/demo-05.png",
        set: (v) => v === "" ? undefined : v
    }
    },
    price : {
        type : Number,
        required : true
    },
    location : {
        type : String,
        required : true
    },
    country : {
        type : String,
        required : true
    }
});

const Listing = mongoose.model("Listing",listingSchema);
module.exports = Listing;