const express = require("express");
const app = express();
const mongoose = require("mongoose");
const ejs = require("ejs");
const path = require("path")
// const methodOverride = require("method-override")

const Listing = require("./models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"))
app.use(express.static("public"))
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

main().then((res)=>{
    console.log("connected with mongodb---------->")
})
.catch((err)=>{
    console.log(err);
})
async function main() {
    await mongoose.connect(MONGO_URL);
}
app.get("/",(req,res)=>{
    res.send("I'm groot");
})

app.get("/listings",async (req,res) =>{
    try{
        const allListings = await Listing.find({});
        res.render("listings/index.ejs",{allListings})
    
    }catch(err){
        res.send(err);
    }
    
})
// add new listing
app.get("/listings/new",(req,res)=>{
    res.render("listings/new.ejs")
})
//show route
app.get("/listings/:id",async (req,res)=>{
    try{
        let {id} = req.params
        let data = await Listing.findById(id)
        res.render("listings/show.ejs",{data})
        console.log(data)
    }catch(err){
        console.log(err)
    }
})
app.post("/listings",async(req,res)=>{
    const newListing = new Listing(req.body.listing)
    await newListing.save();
    res.redirect(303,"/listings")
})

app.listen(3000,()=>{
    console.log("app is live on 3000")
})