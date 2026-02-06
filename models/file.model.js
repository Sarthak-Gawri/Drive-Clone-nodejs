const mongoose=require("mongoose");

const fileSchema=new mongoose.Schema({
    filename:{
        type:String,
        required:true
    },
    path:{
        type:String,
        required:true
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        required:true
    }
})

const fileModel=mongoose.model("file",fileSchema);

module.exports=fileModel;