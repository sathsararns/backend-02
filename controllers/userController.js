import User from "../models/user.js";

export async function createUser(req,res) {
    try {
        
        const user = await User.findOne({email: req.body.email})
        
        if( user !=null){
            res.json({ message : "User already exists"})
            return
        }

        const newUser =new User({
            email : req.body.email,
            firstName : req.body.firstName,
            lastName : req.body.lastName,
            password : req.body.password
            
        })

        await newUser.save()
        res.json({ message : "User created successfully"})

    } catch (error) { 
        res.json({message: error.message})
    }
}

