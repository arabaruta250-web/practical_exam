import JWT from "jsonwebtoken";

const auth= (req,res,next)=>{
    const token=req.header("Authorization")?.split(" ")[1];
    if(!token) return res.status(401).json({message:"invalid token"});
    JWT.verify(token,process.env.JWT_SECRET,(err,user)=>{
        if(err) return res.status(403).json({message:"access denied"});
        req.user= user;
        next();
    });
};
export default auth;