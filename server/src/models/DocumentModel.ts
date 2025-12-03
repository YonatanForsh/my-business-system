import mongoose, { ObjectId, Schema } from "mongoose"

export interface IDocument extends Document {
    user: ObjectId
    type: string
    number: number
    date: Date
    person: ObjectId
    billTo: string
    documentStatus: string
    orderStatus: string
    productList: IDocumentProduct []
    note: string
};

export interface IDocumentProduct {
    product: ObjectId | string
    discount?: number
    count: number
    isReady: boolean | number
};

const documentSchema = new Schema<IDocument>({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    type: {
        type: String,
        required: true
    },
    number: {
        type: Number,
        required: true
    },
    date: {
        type: Date,
        default: Date.now()
    },
    person: {
        type: Schema.Types.ObjectId,
        ref: 'person',
    },
    billTo: {
        type: String,
        required: true
    },
    documentStatus: {
        type: String,
        required: true
    },
    orderStatus: {
        type: String,
        required: true
    },
    productList: {
        type: [{
            product: {
                type: Schema.Types.ObjectId,
                ref: 'product',
            },
            discount:{
                type: Number,
            },
            count: {
                type: Number,
                required: true
            },
            isReady: {
                type:  Number || Boolean,
                required: true,
                default: false
            }
        }],
        required: true
    },
    note: {
        type: String,
        required: false
    }
});

export default mongoose.model<IDocument>('document', documentSchema);
