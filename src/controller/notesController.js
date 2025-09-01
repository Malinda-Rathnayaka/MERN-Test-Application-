import Note from "../model/Note.js"

export async function getAllNotes(req,res) {
    try {
        const notes = await Note.find()
        res.status(200).json(notes);

    } catch (error) {
        console.log("Error in getAllNotes controller",error);
        
        res.status(500).json({message:"Internal server error"})
    }
}

export async function createNotes(req,res) {
    try {
        const {title,content} = req.body
        console.log("title, content");
        
        const note = new Note({title, content});

        const savedNote= await note.save();
        res.status(201).json(savedNote);
    } catch (error) {
        console.error("error in create note controller",error);
        res.status(500).json({message:"internal server error"});
        
    }
}

export async function updateNotes(req,res)  {    
    try {
        const {title,content} =  req.body;
        const updatedNotes = await Note.findByIdAndUpdate(
            req.params.id,
            {title,content},
            {
                new: true,
            }
        );


        if(!updatedNotes) return res.status(404).json({message:"Note not found"})

        res.status(200).json(updatedNotes);
    } catch (error) {
        console.error("error in update note controller",error);
        res.status(500).json({message:"internal server error"})

    }
}

export async function deleteNotes(req,res)  {
    try {
       // const {title,content} = req.body;
        const deletedNote = await Note.findByIdAndDelete(req.params.id)
        if(!deleteNotes) return res.status(404).json({message:"Note not found"});
        res.json({message:"deleted successfully"});
    } catch (error) {
        console.error("error in delete note controller",error);
        res.status(500).json({message:"internal server error"})
    }
}