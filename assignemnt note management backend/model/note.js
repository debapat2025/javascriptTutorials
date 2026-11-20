const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
title:{
    type:String,
    required: [true,'Please provide a title for the note']
},
content:{
    type: String,
    required: [true,'Please provide content for the note']
},
createdAt:{
    type: Date,
    default:Date.now
}
})

module.exports = mongoose.model('Note',noteSchema)