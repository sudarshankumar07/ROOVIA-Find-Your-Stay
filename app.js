const express = require("express");
const app = express();
const mongoose = require("mongoose");
const ejs = require("ejs");
const path = require("path")
// const methodOverride = require("method-override")

const Listing = require("./models/listing.js");
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
const ejsMate = require("ejs-mate");
const wrapAsync = require("./utils/wrapAsync.js")
const ExpressError = require("./utils/ExpressError.js")
const { JoiListingSchema } = require("./schema.js")

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"))
app.set(express.static(path.join(__dirname,"/public")))
app.use(express.static("public"))
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.engine("ejs",ejsMate);
const methodOverride = require("method-override");
app.use(methodOverride("_method"));

// Joi Schema Validation listing
const validateSchema = (req,res,next)=>{
    const {error} = JoiListingSchema.validate(req.body);
    if(error){
         const errMsg = error.details.map(el => el.message).join(", ");
        throw new ExpressError(400, errMsg);
    }else{
        next();
    }
}

// Utility middleware - loger
app.use((req,res,next)=>{
    req.time = new Date(Date.now()).toString();
    console.log(req.method,req.hostname,req.path,req.time)
    next()
})


main().then((res)=>{
    console.log("connected with mongodb---------->")
})
.catch((err)=>{
    console.log(err);
})
async function main() {
    try{
        await mongoose.connect(MONGO_URL);
    }catch(err){
        console.log(err);
    }
    
}
app.get("/",(req,res)=>{
    res.redirect("listings");
})

app.get("/listings",wrapAsync(
    async (req,res) =>{
        const allListings = await Listing.find({});
        res.render("listings/index.ejs",{allListings})
    
}))
// add new listing
app.get("/listings/new",(req,res)=>{
    res.render("listings/new.ejs")
})
//show route
app.get("/listings/:id",wrapAsync(
    async (req,res)=>{
        let {id} = req.params
        let data = await Listing.findById(id)
        res.render("listings/show.ejs",{data})
}))
// post new to listings
app.post("/listings",validateSchema,wrapAsync(
    async(req,res)=>{
    const newListing = new Listing(req.body.listing)
    await newListing.save();
    res.redirect(303,`listings/${newListing._id}`)
}))

// edit to existing listing
app.get("/listings/:id/edit",wrapAsync(
    async(req,res)=>{
    let {id} = req.params
    let data = await Listing.findById(id)
    res.render("listings/edit.ejs",{data})
}))
//update route
app.put("/listings/:id",validateSchema,wrapAsync(
    async(req,res)=>{
    if(!req.body.listing){
        throw new ExpressError(400,"Bad Request")
    }
    let {id} = req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing})
    res.redirect(`/listings/${id}`)
}))

//DESTROY ROUTE ----> DANGER
app.delete("/listings/:id",wrapAsync(
    async(req,res)=>{
    let {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    res.redirect('/listings');
}))

app.all("/{*splat}",(req,res,next)=>{
    next(new ExpressError(404,"page not found"))
})
//Error Handler Middleware
app.use((err,req,res,next)=>{
    let{status = 500, message = "something went wrong"} = err
    // console.log(err)
    // res.status(status).send(message)
    res.status(status).render("errors/error.ejs",{err,status})
})
//404 Page Not found
// app.use((req,res,next)=>{
   
//     res.send("Page Not Found 404")
//})
app.listen(3000,()=>{
    console.log("app is live on 3000");
})