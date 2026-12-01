const Joi = require("joi");
module.exports.JoiListingSchema = Joi.object({
    listing :  Joi.object({
        title : Joi.string().trim().required(),
        description : Joi.string().required(),
        location : Joi.string().trim().required(),
        country : Joi.string().trim().required(),
        price : Joi.number().min(1).required(),
        image : Joi.object({
            url : Joi.string().trim().allow("",null),
            filename : Joi.string().trim().allow("",null)
        }).allow(null)

    }).required()
})