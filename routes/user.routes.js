import express from 'express'

const userRoutes = express.Router();


userRoutes.get("/",(req,res)=> {
    res.json({
        success:true,
        user : {
            id : 1,
            name : "Amjad",
            email: "amjadfast87@gmail.com",
            role : 'Admin'
        }
    })
})

userRoutes.post("/login",(req,res)=> {

    const {email, password} = req.body;

    if(password.length < 8){
        return res.status(400).json({success:false, message:'password must be at least 8 character'})
    }

     console.log(email,' ',password);


     res.status(200).json({success: true, user:{email,password},message:'User login successfully'});
     
})





export default userRoutes;