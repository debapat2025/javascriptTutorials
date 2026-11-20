const express= require('express');
const router=express.Router();

const {getAllNotes,createnewNote,getNoteById,deletenotebyId,updatebnote,getAllNoteswithsearch}= require('../controller/note-controller.js');




router.get('/getallnotes',getAllNoteswithsearch)
router.post('/addnote',createnewNote)
// router.get('/getnotebyid/:id',getNoteById)
router.get('/getnotebyid',getNoteById)
router.delete('/deletenotebyid/:id',deletenotebyId)
router.put('/updatenote/:id',updatebnote)

module.exports = router;