import mongoose, { ObjectId, Schema } from "mongoose";

export interface IProduct extends Document{
    user: ObjectId
    name: string,
    countInStock: number,
    price: number,
    provider: ObjectId,
    note: string
}

const productSchema = new Schema<IProduct>({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    name: {
        type: String,
        required: true,
        unique: true
    },
    countInStock: {
        type: Number,
        required: true,
        default: 0
    },
    price: {
        type: Number,
        required: true,
        default: 0
    },
    provider: {
        type: Schema.Types.ObjectId,
        ref: 'provider',
        default: null,
    },
    note: {
        type: String,
        required: false
    }
})

export default mongoose.model<IProduct>('product', productSchema)
