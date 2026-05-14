
import type { Request, Response } from 'express';
import todoSchema from '../model/todoSchema.ts';

export const createTodo = async(req: Request, res: Response):Promise<Response>=>{
    try{
        const {title} = req.body
        // const newTodo =  new todoSchema({title})
        // await newTodo.save()
        const newTodo = await todoSchema.create({title})

        
        return res.status(201).json({
            success: true,
            data:newTodo
        })
    }catch(error){
        return res.status(400).json({
            success: false,
            error:error
        })
    }
}

// export const getAllTodo = async (req, res)=>{
//     try {
//         const allTodo = await todoSchema.find({})
//         res.status(200).json({
//         success: true,
//         message:'Todo Fetched Succesfully',
//         data:allTodo
//     })
//     } catch (error) {
//         res.status(400).json({
//             success:false,
//             message:'Failed to fetched Todo',
//             error
//         })
//     }
// }

// export const delTodo = async(req, res)=>{

//     try {
//         const {id} = req.body
//         // console.log(itemToDel)
//         const delTodo = await todoSchema.findByIdAndDelete(id)
//         res.status(200).json({
//             success:true,
//             message:'Todo Deleted Succesfully',
//             data: delTodo
//         })
//     } catch (error) {
//         res.status(400).json({
//             success:false,
//             message:'Failed to Delete todo'
//         })
        
//     }
// }

// export const updateTodo = async(req, res)=>{
//     try {
//         const updateTodo = req.body
//         const updated = await todoSchema.findByIdAndUpdate({_id:updateTodo.id},{title:updateTodo.updateTitle},{new:true})
//         res.status(201).json({
//             success:true,
//             message:"todo Updated",
//             data:updated,
//         })
//     } catch (error) {
//         res.status(400).json({
//             success:false,
//             error
//         })
//     }
// }
