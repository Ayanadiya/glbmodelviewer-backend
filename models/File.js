const mongoose= require('mongoose');

const fileSchema= new mongoose.Schema({
    filename:{
        type:String,
        required: true,
    },
    contentType:String,
    data:Buffer
});

module.exports= mongoose.model('File', fileSchema);