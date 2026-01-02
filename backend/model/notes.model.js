import mongoose from "mongoose";

const notesSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        
    },
    tittle:{
        type:String,
        required:true
    },
    content:{
        type:String,
        required:true
    },
},{timestamps:true});
const Notes = mongoose.model('Notes',notesSchema);
export default Notes ;