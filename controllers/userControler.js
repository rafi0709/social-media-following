import asynchendler from "express-async-handler";
import prisma from "../prisma/client.js";



export const getAllUsers= asynchendler(async(req, res)=>{
    const users=await prisma.user.findMany();
    res.status(200).json(users);
});
export const createUser= asynchendler(async(req, res)=>{
    const user=await prisma.user.create({
        data:req.body,
    });
    res.status(200).json(user);
});