const Note = require("../model/note");

const getAllNotes = async (req, res) => {
  try {
    const allNotes = await Note.find();

    if (allNotes.length > 0) {
      res.status(200).json({
        success: true,
        data: allNotes,
        message: "All notes fetched",
      });
    } else {
      res.status(404).json({
        succes: false,
        message: "No notes found",
      });
    }
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error fetching notes",
    });
  }
};


const getAllNoteswithsearch = async (req, res) => {
  try {
    const { search } = req.query;

    let query = {};

    if (search) {
      query = {
        $or: [
          { title: { $regex: search, $options: "i" } },
          { content: { $regex: search, $options: "i" } }
        ]
      };
    }

    const allNotes = await Note.find(query);

    if (allNotes.length > 0) {
      return res.status(200).json({
        success: true,
        data: allNotes,
        message: "Notes fetched successfully"
      });
    } else {
      return res.status(404).json({
        success: false,
        data: [],
        message: "No notes found"
      });
    }

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Error fetching notes",
      error: err.message
    });
  }
};



const createnewNote =async(req,res)=>{
    const newnote = req.body;
    try{
        const createNote=await Note.create(newnote);
        res.status(200).json({
            success:true,
            data:createNote,
            message:"Note created successfully"
        })

        
    }
    catch(err){
        res.status(500).json({
            success:false,message:"Error creating note"
        })

    }
    

}

const getNoteById= async(req,res)=>{

//const noteid= req.params.id;
 const noteid = req.query.id;
const note= await Note.findById(noteid)
try{
res.status(200).json({
    success:true,
    data:note,
    message:"Note fetched successfully"
})
}
catch(err){
    res.status(500).json({
        success:false,
        message: "Eroor in fetching data"
    })
}
}

const deletenotebyId = async(req,res)=>{
    const deleteid= req.params.id;
    const deletednote= await Note.findByIdAndDelete(deleteid);
    try{
res.status(200).json({
    success:true,
    message:"Note deleted successfully",
    data:deletednote
})
    }
    catch(err){
         res.status(500).json({
        success:false,
        message: "Eroor in fetching data"
    })
    }
}

const updatebnote=async(req,res)=>{
const updtenoteid=req.params.id;
const newnotedata=req.body;
const updatednote=await Note.findByIdAndUpdate(updtenoteid,newnotedata,{new:true});

 try{
    res.status(200).json({
        success:true,
        data:updatednote,
        message:"Note updated successfully"
    })
 }
 catch(err){
    res.status(500).json({
        success:false,
        message:"Error updating note"
    })
 }





}





module.exports = { getAllNotes ,createnewNote,getNoteById,deletenotebyId,updatebnote,getAllNoteswithsearch};
