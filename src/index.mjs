import express from "express"

const app= express()

const tasks  = [ {id:1,task_name:"Problem solving"},
    {id:2,task_name:"Aptitude"},
     {id:3,task_name:"Book"},
      {id:4,task_name:"Backend"}
]
app.use(express.json())
app.listen(3000,()=>{
    console.log("Server is on")
})


app.get('/',(req,res)=>{
    res.send(tasks);
})

app.get('/api/tasks/:id',(req,res)=>{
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

app.get('/api/tasks',(req,res)=>{
    console.log(req.query)
    const {filter, value} = req.query
    console.log(filter)
    console.log(value)
        if(filter && value){
          return  res.send(tasks.filter(p=> p[filter].toLowerCase().includes(value.toLowerCase())))
        }
   return res.status(404).send("Not working")
})


// post

app.post('/api/tasks',(req,res)=>{
    const{task_name} = req.body
    const newTask = {
        id: tasks.length ? tasks[tasks.length-1].id +1:1,
       task_name
    }
    tasks.push(newTask)
    // console.log(req)

    res.send({msg:"added"})
})

app.put('/api/tasks/:id',(req,res)=>{
    const id = parseInt(req.params.id)

    const index = tasks.findIndex(task=>task.id === id)

    if(index === -1){
        return res.send("Not")
    }
    const {task_name} = req.body

    const newtask = {
        id,
        task_name
    }
    tasks[index] = newtask

    res.send(newtask)

   
})


// patch


app.patch('/api/tasks/:id',(req,res)=>{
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


// delete

app.delete('/api/tasks/:id',(req,res)=>{
    const id = parseInt(req.params.id)
    const index = tasks.findIndex(task=>task.id===id)
    if(index === -1){
        return res.send("This is not possible")
    }

    tasks.splice(index,1)
    res.send({msg:"Deleted"})
})