const express= require('express');
const multer = require('multer');
const fileController= require('../controllers/file');

const upolad=multer();

const router=express.Router();

router.post('/upload', upolad.single('file'), fileController.uploadFile);
router.get('/files', fileController.getFiles);
router.get('/files/:id', fileController.getFileById);

module.exports= router;