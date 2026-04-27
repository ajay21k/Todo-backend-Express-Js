export const taskValidator = {
    task_name:{
        notEmpty:{
            errorMessage:"Task name is required"
        },
        isString:{
            errorMessage:"Task is must to be String"
        },
        isLength:{
            options:{min:3},
            errorMessage:"The task length should be > 3 "
        }
    }
}