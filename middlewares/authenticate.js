import jwt from "jsonwebtoken"

export default function(req, res, next){
    const header = req.headers("authorization");

    if (header==null) {
      next();
    }else {
      const token = header.replace("Bearer ", "");
      console.log(token);

      jwt.verify(token, "secretkey1234", 
        (err, decoded) => {
          console.log(decoded);
            if(decoded == null){  
              res.status(401).json({message: "Invalid token"})
            }else { 
              req.user = decoded;
              next();
            }
        }   
      )              
    }

    next();
  }