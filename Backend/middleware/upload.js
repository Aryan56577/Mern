const multer = require("multer");

// multer config
const storage = multer.diskStorage({
    Destination: function(req,file,cb){
        cb(null,'uploadPhotos/')
    },
    fileName:function(req,file,cb){
        cb(null,file.originalname)
    }
})
const upload = multer({storage})
module.exports = upload