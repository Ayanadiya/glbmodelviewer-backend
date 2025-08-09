const File= require('../models/File');


exports.uploadFile= async(req,res)=>{
    try {
        if(!req.file)
        {
            return res.status(400).json({message:"No file to save"})
        }

        const newFile= new File({
            filename:req.file.originalname,
            contentType:req.file.mimetype,
            data:req.file.buffer
        });
        const file= await newFile.save();
        res.status(201).json(file);
    } catch (error) {
        console.log("Error in uploading file", error)
        res.status(500).json({message:"Internal server error"});
    }
    
};

exports.getFiles= async (req,res)=>{
    try {
        const files= await File.find();
        res.status(200).json(files);
    } catch (error) {
        console.log("Error in fetching data", error);
        res.status(500).json({message:"Internal server error"})
    }
};

exports.getFileById=async(req,res)=>{
    try {
        const fileId=req.params.id;
        const file= await File.findById(fileId);
        
        if(!file){
            return res.status(404).json({msg:'File not found'});
        }
        res.setHeader('Content-Type', 'model/gltf-binary');
        res.setHeader('Content-Disposition', `inline; filename="${file.filename}"`)
        res.send(file.data);
    } catch (error) {
        console.log(error);
        res.status(500).json({message:'Server error'});
    }
};