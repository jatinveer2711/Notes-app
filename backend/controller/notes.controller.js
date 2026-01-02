import Notes from '../model/notes.model.js';



// create note
export const createNote = async(req,res)=>{
    try {
        const {tittle,content}= req.body;
        if(!tittle || !content){
            return res.status(400).json({message:"tittle and content are required"})
        }
        const userId = req.user.id
        const newnote = await Notes.create({
            userId,
            tittle,
            content
        });
        return res.status(201).json({message:"note created successfully",note:newnote})
    } catch (error) {
        return res.status(500).json({message:error.message })
    }
};

// get all notes
export const getNotes = async(req,res)=>{
    try {
        const userId = req.user.id;
        const notes = await Notes.find({userId}).sort({createdAt:-1});
        if(notes.length===0){
            return res.status(404).json({message:"no notes found"})
        }
        return res.status(200).json({notes})
    } catch (error) {
        return res.status(500).json({message:error.message})
    }
}

// update note

export const updateNote = async(req,res)=>{
    try{
        const {id} = req.params;
        const userId = req.user.id;
        const note = await Notes.findOneAndUpdate({_id:id,userId},req.body,{new:true})
        if(!note){
            return res.status(404).json({message:"id not found"})
        }
        return res.status(200).json({message:"note update successfully",note})
    } catch (error) {
    return res.status(500).json({message:error.message})
    }
}

//  delete note

export const deleteNote = async(req,res)=>{
    try {
        const {id} = req.params;
        const userId = req.user.id;
        const note = await Notes.findOneAndDelete({_id:id,userId});
        if(!note){
            return res.status(404).json({message:"id not found"})
        }
        return res.status(200).json({message:"note deleted successfully"})
    } catch (error) {
        return res.status(500).json({message:error.message})
    }
}

