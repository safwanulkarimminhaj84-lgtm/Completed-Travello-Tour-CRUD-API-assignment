const mongoose = require('mongoose');
const tourSchema = new mongoose.Schema(
    {
        title: {
            type:String,
            required:true,
            trim:true,
        },
        location:{
            type:String,
            required:true,
            trim:true,
        },
        price:{
            type:Number,
            required:true,
        },
        description:{
            type:String,
            required:true,
        },
    },
    {
        timestamps:true,
    }
);
module.exports = mongoose.model('Tour',tourSchema);