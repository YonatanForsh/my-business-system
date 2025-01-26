import { model, ObjectId, Schema } from "mongoose";

export interface IUser extends Document{
    user: ObjectId
    description: string
    isCompleted: boolean
};

const taskSchema = new Schema<IUser>({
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

export default model<IUser>('task', taskSchema);