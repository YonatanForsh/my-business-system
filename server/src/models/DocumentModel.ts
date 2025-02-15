import mongoose, { ObjectId, Schema } from "mongoose"

export interface IDocument extends Document {
    user: ObjectId
    type: string
    number: number
    date: Date
    person: ObjectId
    documentStatus: string
    orderStatus: string
    productList: IDocumentProduct []
    note: string
};

export interface IDocumentProduct {
    productId: ObjectId | string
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
            productId: {
                type: Schema.Types.ObjectId || String,
                ref: 'product',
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
