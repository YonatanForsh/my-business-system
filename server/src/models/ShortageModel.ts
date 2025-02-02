import mongoose, { ObjectId, Schema } from "mongoose";

export interface IShortageModel extends Document {
    user: ObjectId
    product: ObjectId
    count: number
    provider: ObjectId
    customers: ObjectId []
};

const ShortageModel = new Schema<IShortageModel>({
    user: { 
        type: Schema.Types.ObjectId, 
        ref: 'user', 
        required: true 
    },
    product: { 
        type: Schema.Types.ObjectId, 
        ref: 'product', 
        required: true 
    },
    count: {
        type: Number, 
        required: true 
    },
    provider: { 
        type: Schema.Types.ObjectId, 
        ref: 'person', 
        required: false
    },
    customers: {
        type: [
        { 
            type: Schema.Types.ObjectId, 
            ref: 'person' 
        }
        ],
        required: false
    }
});

export default mongoose.model<IShortageModel>('Shortage', ShortageModel);
