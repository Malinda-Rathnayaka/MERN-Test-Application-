import express from "express"
import { getAllNotes,createNotes,updateNotes,deleteNotes } from "../controller/notesController.js";

const router = express.Router();



router.get("/",getAllNotes);
router.post("/",createNotes);
router.put("/:id",updateNotes);
router.delete("/:id",deleteNotes);


export default router;

// app.get("/api/notes", (req,res) => {
     
//     res.status(200).send("you got 20 notes");
// });

// app.post("/api/notes", (req,res) => {
     
//     res.status(201).json({message:"post created successfuly!"});
// });

// app.put("/api/notes:id", (req,res) => {
     
//     res.status(201).json({message:"post updated successfuly!"});
// });

// app.put("/api/notes:id", (req,res) => {
     
//     res.status(201).json({message:"note deleted successfuly!"});
// });