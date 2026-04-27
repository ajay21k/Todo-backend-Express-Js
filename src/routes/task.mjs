import { Router } from "express";
import { tasks } from "../data/data.mjs";
import { checkSchema,validationResult,matchedData } from "express-validator";

import { taskValidator } from "../validationSchema.mjs";
const router = Router();

router.get('/',(req,res)=>{
    res.send(tasks);
})

router.get('/:id',(req,res)=>{
    const id = parseInt(req.params.id)
    console.log(id)
    if(isNaN(id)){
        return res.send({msg:"Your id is invalid"})
    }
    const task = tasks.find((task)=> task.id === id)
    if(task){
    return res.send(task)
    }
    return res.status(404).send({msg:"The entered id is not found"})
})


router.get('/',(req,res)=>{
    console.log(req.query)
    const {filter, value} = req.query
    console.log(filter)
    console.log(value)
        if(filter && value){
          return  res.send(tasks.filter(p=> p[filter].toLowerCase().includes(value.toLowerCase())))
        }
   return res.status(404).send("Not working")
})

router.post('/',checkSchema(taskValidator),(req,res)=>{
    const error = validationResult(req)
    if(!error.isEmpty()){
        return res.send("Error")
    }
    const{task_name} = req.body
    const data = matchedData(req)
    const newTask = {
        id: tasks.length ? tasks[tasks.length-1].id +1:1,
       data
    }
    tasks.push(newTask)
    // console.log(req)

    res.send({msg:"added"})
})
router.put('/:id',checkSchema(taskValidator),(req,res)=>{
    const id = parseInt(req.params.id)
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.send(errors.array())
    }

    const index = tasks.findIndex(task=>task.id === id)

    if(index === -1){
        return res.send("Not")
    }
    // const {task_name} = req.body
    const data = matchedData(req)
    const newtask = {
        id,
        ...data
    }
    tasks[index] = newtask

    res.send(newtask)

   
})

router.patch('/:id',(req,res)=>{
    const id = parseInt(req.params.id)

    const index = tasks.findIndex(task=> task.id === id)
    if(index=== -1){
       return res.send("It is not possible")
    }

    tasks[index] = {
        ...tasks[index],
        ...req.body
    }

    res.status(200).send(tasks[index])
})

router.delete('/:id',(req,res)=>{
    const id = parseInt(req.params.id)
    const index = tasks.findIndex(task=>task.id===id)
    if(index === -1){
        return res.send("This is not possible")
    }

    tasks.splice(index,1)
    res.send({msg:"Deleted"})
})


export default router