import { model, Schema } from "mongoose"

interface Todo {
    title: string;
    subject?: string;
}

const todoSchema = new Schema<Todo>({
    title:{
        type: String,
        required: true
    },
    subject:{
        type: String
    }
})

export default model('TodoTs',todoSchema)