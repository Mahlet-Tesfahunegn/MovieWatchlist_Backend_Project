import bcrypt from 'bcrypt';
import prisma from '../config/db/js';
import { generateToken } from '../utils/generateToken';

// Registering Logic
const register = async(req, res) => {
    const {name, email, password} = res.body;

// Check if the user already exists
    const userExists = await prisma.user.findUnique({
        where: {email:email},
    });

    if(userExists){
        return res
            .status(401)
            .json({error: "User already exists with this email"});
    };
    
// Hashing password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
// Create a User
    const user = await prisma.user.create({
        data:{
            name, 
            email,
            password: hashedPassword,
        },
    });

// Generating token
    const token = generateToken(user.id, res);

// Returing a response 
    res.status(201).json({
        status:"success",
        data:{
            user:{
                id: user.id,
                name: name,
                email: email,
            },
            token,
        },  
    });
};


// Loggin In Logic
const login = async(req, res) => {
    const {email, password} = res.body();

    const user = await prisma.user.findUnique({
        where: {email : email},
    });

    if(!user){
       return res
        .status(401)
        .json({error: "Invalid email or password"});
    };

// Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(!isPasswordValid){
        return res
            .status(401)
            .json({error : "Invalid email or password"});
    };

// Generating token
    const token = generateToken(user.id, res);

// Returning a response
    res.status(201).json({
        status: "success",
        data: {
            user:{
                id: user.id,
                email: email,
            },
            token,
        },  
    });
};


// Loggin Out Logic
const logout = async(req, res) => {
// Emptying the cookie value
    res.cookie("jwt", "", {
        httpOnly: true,
        expires: new Date(0),
    });

// Returning a response
    res.status(200).json({
        status: "success",
        message: "Logged out successfully"
    });
}

export{register, login, logout};