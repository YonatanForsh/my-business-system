import mongoose, { ObjectId, Schema } from "mongoose";

export interface ITask extends Document{
    user: ObjectId
    description: string
    isCompleted: boolean
};

const taskSchema = new Schema<ITask>({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    description: {
        type: String,
        required: true
    },
    isCompleted: {
        type: Boolean,
        required: true
    }
});

export default mongoose.model<ITask>('task', taskSchema)