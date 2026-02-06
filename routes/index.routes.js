const express=require("express");

const router=express.Router();

const upload = require('../config/multer.config')
const supabase = require('../config/supabase')

const authMiddleware=require("../middlewares/auth.middleware");

const fileModel=require("../models/file.model");

router.get("/home",authMiddleware,async(req,res)=>{
    const userFiles=await fileModel.find({
      userId:req.user.userId
    })
    console.log(userFiles);
    res.render("home",{
      files:userFiles
    });
})

router.post('/upload-file',authMiddleware, upload.single('file'), async (req, res) => {
  try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const filePath = `uploads/${Date.now()}-${req.file.originalname}`;

      const { data, error } = await supabase.storage
        .from('Drive')
        .upload(filePath, req.file.buffer, {
          contentType: req.file.mimetype,
        });

      if (error) {
        return res.status(400).json({ error: error.message });
      }

      const newFile = await fileModel.create({
        filename: req.file.originalname,
        path: filePath,
        userId: req.user.userId
      });

      res.json({
        message: "File uploaded successfully",
        file: newFile
      });

    } catch (err) {
      res.status(500).json({ error: err.message });
    }
})

router.get("/download/:id", authMiddleware, async (req, res) => {
  try {
    const fileRecord = await fileModel.findOne({
      userId: req.user.userId,
      _id: req.params.id
    });

    if (!fileRecord) {
      return res.status(404).json({ message: "File not found" });
    }

    const { data, error } = await supabase.storage
      .from("Drive")
      .createSignedUrl(fileRecord.path, 60,{
        download: fileRecord.filename
      }); // 60 seconds

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.redirect(data.signedUrl);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports=router;

