const User=require('../models/user');
const bcrypt = require('bcrypt' );

// Controller function to create a new studentr
const registerStudent=async (req,res)=>{
    try{
        const {name,email,password,studentRegNo}=req.body;  
        const existingStudent=await User.findOne({email});  
        if(existingStudent){
            return res.status(400).json({message:"Student with this email already exists"});
        }
        if(!name || !email || !password || !studentRegNo){
            return res.status(400).json({message:"All fields are required"});
        }   
        const hashedPassword=await bcrypt.hash(password,10);
        const newStudent=new User({ 
            name,       
            email,
            password:hashedPassword,
            studentRegNo,
            role:"student"
        });
        await newStudent.save();
        res.status(201).json({message:"Student registered successfully"});
    }catch(error){
        console.error("Error registering student:",error.message);
        res.status(500).json({message:"Server error"});
    }
};  
console.log("Student controller loaded");
const loginStudent = async (req,res) => {
    console.log("Login student called");
    try{
        console.log("Request body:", req.body);
        const {email,password}=req.body;
        const student=await User.findOne({email});
        if(!student){
            return res.status(400).json({message:"Invalid email"});
        }
        const isPasswordValid=await bcrypt.compare(password,student.password);
        if(!isPasswordValid){
            return res.status(400).json({message:"Invalid password"});
        }
        res.status(200).json({message:"Login successful"});
    }
    catch(error){
        console.error("Error logging in student:",error.message);
        console.log(error);
        res.status(500).json({message:"Server errorssss",error:error.message});
    }
};

const getAll=async(req,res)=>{
    try{
        const students=await User.find();
        res.status(200).json({message:"Students fetched successfully",students});
    }catch(error){
       
        res.status(500).json({message:"Server error"});
        console.log(error)
    }
};
module.exports={registerStudent,loginStudent,getAll};                 

