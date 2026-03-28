const uploadController =(req,res,next)=>{
    console.log("upload controller hit")
    console.log(req.file)
    try{
        res.status(200).json({message:"successfull upload image"})

    }catch{
        (error)=>{
            res.status(400).json({
                message:"error in uplaod controller"
            })
        }
    }

}
module.exports = uploadController