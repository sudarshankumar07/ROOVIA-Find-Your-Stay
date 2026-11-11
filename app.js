const express = require("express");
const app = express();
const mongoose = require("mongoose");
const ejs = require("ejs");
const path = require("path")
// const methodOverride = require("method-override")

const Listing = require("./models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

const ejsMate = require("ejs-mate");

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"))
app.set(express.static(path.join(__dirname,"/public")))
app.use(express.static("public"))
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.engine("ejs",ejsMate);
const methodOverride = require("method-override");
app.use(methodOverride("_method"));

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
    res.redirect("listings");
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
    }catch(err){
        console.log(err)
    }
})
// post new to listings
app.post("/listings",async(req,res)=>{
    const newListing = new Listing(req.body.listing)
    await newListing.save();
    res.redirect(303,`listings/${newListing._id}`)
})

// edit to existing listing
app.get("/listings/:id/edit",async(req,res)=>{
    let {id} = req.params
    let data = await Listing.findById(id)
    res.render("listings/edit.ejs",{data})
})
//update route
app.put("/listings/:id",async(req,res)=>{
    let {id} = req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing})
    res.redirect(`/listings/${id}`)
})
//DESTROY ROUTE ----> DANGER
app.delete("/listings/:id",async(req,res)=>{
    let {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    res.redirect('/listings');
})
app.listen(3000,()=>{
    console.log("app is live on 3000");
})