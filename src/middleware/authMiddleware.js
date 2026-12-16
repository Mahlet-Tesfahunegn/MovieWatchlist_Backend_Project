import {prisma} from "@prisma/client";

const authMiddleware = async(req, res, next) => {
     
    let token;

// Check whether there is a token either in the request header or the cookie
    if(req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
        token = req.headers.authorization.split()[1];
    }else if(req.cookie?.jwt){
        token = req.cookie.jwt;
    }

    if(!token){
        res.status(404).json({
            error: "Not authorized, no token provided",
        })
    };

// Extracting the user id
    try{
        const decode = jwt.verify(token, process.env.JWT_SECRET);

        const user = await prisma.user.findUnique({
            where: {id: decode.id},
        });

        if(!user){
            res.status(401).json({
                error:"User no longer exists"
            });
        };

    // Addding the user in the request object
        req.user = user;

    // Allowing the route to contine
        next()
    }catch(err){
        return res.status(401).json({error: "Not authorized, token failed"});
    }
    
};

export default authMiddleware;